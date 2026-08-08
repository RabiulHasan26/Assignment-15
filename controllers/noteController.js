const redisClient = require('../config/redis');

const saveNote = async (req, res) => {
  try {
    const { note } = req.body;

    if (!note) {
      return res.status(400).json({
        success: false,
        message: 'Note is required',
      });
    }

    await redisClient.set('userNote', note, {
      EX: 600,
    });

    res.json({
      success: true,
      message: 'Note saved successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to save note',
    });
  }
};

const getNote = async (req, res) => {
  try {
    const note = await redisClient.get('userNote');

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'No note found or note expired',
      });
    }

    res.json({
      success: true,
      note,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get note',
    });
  }
};

const deleteNote = async (req, res) => {
  try {
    await redisClient.del('userNote');

    res.json({
      success: true,
      message: 'Note deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete note',
    });
  }
};

module.exports = {
  saveNote,
  getNote,
  deleteNote,
};
