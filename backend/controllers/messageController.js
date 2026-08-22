// Message Controller Placeholders
const getMessages = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      message: 'Get messages endpoint placeholder',
      data: [],
    });
  } catch (error) {
    next(error);
  }
};

const sendMessage = async (req, res, next) => {
  try {
    return res.status(201).json({
      success: true,
      message: 'Message sent successfully placeholder',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMessages,
  sendMessage,
};
