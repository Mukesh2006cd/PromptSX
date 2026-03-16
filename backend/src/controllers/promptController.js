import Prompt from '../models/Prompt.js';

export const createPrompt = async (req, res) => {
  try {
    const { title, description, content, tags, category } = req.validatedBody;

    const prompt = new Prompt({
      title,
      description,
      content,
      tags: tags || [],
      category,
      author: req.user.id,
    });

    await prompt.save();

    res.status(201).json({
      success: true,
      message: 'Prompt created successfully',
      prompt,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllPrompts = async (req, res) => {
  try {
    const { category, sort, limit = 10, skip = 0, search } = req.query;

    let filter = { isPublished: true };

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$text = { $search: search };
    }

    const prompts = await Prompt.find(filter)
      .populate('author', 'username avatar bio')
      .sort(sort || '-createdAt')
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Prompt.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      prompts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPromptById = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id).populate('author', 'username avatar bio');

    if (!prompt) {
      return res.status(404).json({
        success: false,
        message: 'Prompt not found',
      });
    }

    res.status(200).json({
      success: true,
      prompt,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updatePrompt = async (req, res) => {
  try {
    let prompt = await Prompt.findById(req.params.id);

    if (!prompt) {
      return res.status(404).json({
        success: false,
        message: 'Prompt not found',
      });
    }

    // Check if user is the author
    if (prompt.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this prompt',
      });
    }

    prompt = await Prompt.findByIdAndUpdate(req.params.id, req.validatedBody, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Prompt updated successfully',
      prompt,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deletePrompt = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id);

    if (!prompt) {
      return res.status(404).json({
        success: false,
        message: 'Prompt not found',
      });
    }

    // Check if user is the author
    if (prompt.author.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this prompt',
      });
    }

    await Prompt.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Prompt deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const likePrompt = async (req, res) => {
  try {
    const prompt = await Prompt.findById(req.params.id);

    if (!prompt) {
      return res.status(404).json({
        success: false,
        message: 'Prompt not found',
      });
    }

    // Check if user already liked
    if (prompt.likes.includes(req.user.id)) {
      // Unlike
      prompt.likes = prompt.likes.filter((id) => id.toString() !== req.user.id);
      prompt.likeCount = Math.max(0, prompt.likeCount - 1);
    } else {
      // Like
      prompt.likes.push(req.user.id);
      prompt.likeCount += 1;
    }

    await prompt.save();

    res.status(200).json({
      success: true,
      message: 'Prompt updated successfully',
      prompt,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTrendingPrompts = async (req, res) => {
  try {
    const prompts = await Prompt.find({ isPublished: true })
      .populate('author', 'username avatar bio')
      .sort('-likeCount')
      .limit(10);

    res.status(200).json({
      success: true,
      prompts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
