import Comment from '../models/Comment.js';
import Prompt from '../models/Prompt.js';

export const createComment = async (req, res) => {
  try {
    const { text } = req.validatedBody;
    const { promptId } = req.params;

    // Check if prompt exists
    const prompt = await Prompt.findById(promptId);
    if (!prompt) {
      return res.status(404).json({
        success: false,
        message: 'Prompt not found',
      });
    }

    const comment = new Comment({
      text,
      author: req.user.id,
      prompt: promptId,
    });

    await comment.save();

    res.status(201).json({
      success: true,
      message: 'Comment created successfully',
      comment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getCommentsByPrompt = async (req, res) => {
  try {
    const { promptId } = req.params;
    const { limit = 10, skip = 0 } = req.query;

    const comments = await Comment.find({ prompt: promptId })
      .populate('author', 'username avatar')
      .sort('-createdAt')
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Comment.countDocuments({ prompt: promptId });

    res.status(200).json({
      success: true,
      total,
      comments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found',
      });
    }

    // Check if user is the author
    if (comment.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this comment',
      });
    }

    await Comment.findByIdAndDelete(req.params.commentId);

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const likeComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: 'Comment not found',
      });
    }

    // Check if user already liked
    if (comment.likes.includes(req.user.id)) {
      // Unlike
      comment.likes = comment.likes.filter((id) => id.toString() !== req.user.id);
      comment.likeCount = Math.max(0, comment.likeCount - 1);
    } else {
      // Like
      comment.likes.push(req.user.id);
      comment.likeCount += 1;
    }

    await comment.save();

    res.status(200).json({
      success: true,
      message: 'Comment updated successfully',
      comment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
