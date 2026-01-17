const mongoose = require("mongoose");

module.exports = async () => {
  const mongoUri =
    "mongodb+srv://anirudh_social_media:SocialMedia123@cluster0.rv25tg8.mongodb.net/";
  try {
    const connect = await mongoose.connect(mongoUri);

    console.log(`mongoDB connected: ${connect.connection.host}`);
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

// {
//       useUnifiedTopology: true,
//       useNewUrlParser: true
//     }
