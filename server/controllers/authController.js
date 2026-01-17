const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {error, success} = require('../utils/responseWrapper');

const signupController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      // return res.status(400).send("All field are required.");
      return res.send(error(400, "All field are reuored"));
    }

    const oldUser = await User.findOne({ email });
    if (oldUser) {
      // return res.status(409).send("user is already registered");
      return res.send(error(409, "user is already registered"));
    }

    const hashedpassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedpassword,
    });

    // return res.status(201).json({
    //   user,
    // });
    return res.send(success(201, {
        user,
      })
    );
  } catch (error) {
    console.log(error);
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      // return res.status(400).send("All field are required.");
      return res.send(error(400, "All field are required."));
    }

    const user = await User.findOne({ email });
    if (!user) {
      // return res.status(404).send("user is not registered");
      return res.send(error(404, "user is not registered."));
    }

    const matched = await bcrypt.compare(password, user.password);
    if (!matched) {
      // return res.status(403).send("Incorrect password");
      return res.send(error(403, "Incorrect password."));
    }

    const accessToken = generateAccessToken({
      _id: user._id,
    });

    const refreshToken = generateRefreshToken({
      _id: user._id,
    });

    res.cookie("jwt", refreshToken, {
      httpOnly: true,
      secure: true,
    });
    // return res.json({accessToken, refreshToken });
    return res.send(success(200, { accessToken}));
  } catch (error) {
    console.log(error);
  }
};

// this api will check the refereshToken validity and generate a new access token
const refreshAccessTokenController = async (req, res) => {
  // const { refreshToken } = req.body;
  const cookies = req.cookies;

  if (!cookies.jwt) {
    // return res.status(401).send("refresh token in cookies is require");
    return res.send(error(400, "refresh token in cookies is require"));
  }
  const refreshToken = cookies.jwt;

  console.log('refresh : ', refreshToken);

  // if (!refreshToken) {
  //   return res.status(401).send("refresh token is required");
  // }

  try {
    const decoded = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_PRIVATE_KEY
    );
    const _id = decoded._id;
    const accessToken = generateAccessToken({
      _id: User._id,
      email: User.email,
    });
    // return res.status(201).json({ accessToken });
    return res.send(success(201, { accessToken }));
  } catch (error) {
    console.log(error);
    // return res.status(401).send("invalid refresh Token");
    return res.send(error(400, "invalid refresh Token"));
  }
};

// internal function
const generateAccessToken = (data) => {
  try {
    const token = jwt.sign(data, process.env.ACCESS_TOKEN_PRIVATE_KEY, {
      expiresIn: "15m",
    });
    console.log(token);
    return token;
  } catch (error) {
    console.log(error);
  }
};

const generateRefreshToken = (data) => {
  try {
    const token = jwt.sign(data, process.env.REFRESH_TOKEN_PRIVATE_KEY, {
      expiresIn: "1y",
    });
    console.log(token);
    return token;
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  signupController,
  loginController,
  refreshAccessTokenController,
};
