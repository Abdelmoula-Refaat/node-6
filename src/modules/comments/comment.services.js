import { Comment } from '../../DB/models/comment.model.js';
import { Post } from '../../DB/models/post.model.js';
import { userModel } from '../../DB/models/user.model.js';
import { Op } from 'sequelize';

export const createBulkComments = async (req, res, next) => {
    try {
        const { comments } = req.body;
        if (!Array.isArray(comments)) {
            return res.status(400).json({ message: "Input must be an array under 'comments' key" });
        }
        
        const createdComments = await Comment.bulkCreate(comments);
        return res.status(201).json({ message: "Comments created", createdComments });
    } catch (error) {
        return res.status(500).json({ message: "Error creating comments", error: error.message });
    }
}

export const updateComment = async (req, res, next) => {
    try {
        const { commentId } = req.params;
        const { userId, content } = req.body;

        const comment = await Comment.findByPk(commentId);
        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        if (comment.userId != userId) {
            return res.status(403).json({ message: "You are not authorized to update this comment" });
        }

        comment.content = content;
        await comment.save();

        return res.status(200).json({ message: "Comment updated", comment });
    } catch (error) {
        return res.status(500).json({ message: "Error updating comment", error: error.message });
    }
}

export const findOrCreateComment = async (req, res, next) => {
    try {
        const { postId, userId, content } = req.body;

        const [comment, created] = await Comment.findOrCreate({
            where: { postId, userId, content },
            defaults: { postId, userId, content } 
        
        });

        return res.status(created ? 201 : 200).json({ 
            message: created ? "Comment created" : "Comment found", 
            comment,
            created
        });
    } catch (error) {
       return res.status(500).json({ message: "Error", error: error.message });
    }
}

export const searchComments = async (req, res, next) => {
    try {
        const { word } = req.query;
        if (!word) return res.status(400).json({message: "Word query param required"});

        const { count, rows } = await Comment.findAndCountAll({
            where: {
                content: {
                    [Op.like]: `%${word}%` 
                }
            }
        });

        if (count === 0) {
             return res.status(404).json({ message: "No comments found" });
        }

        return res.status(200).json({ count, comments: rows });
    } catch (error) {
        return res.status(500).json({ message: "Error searching comments", error: error.message });
    }
}

export const getNewestComments = async (req, res, next) => {
    try {
        const { postId } = req.params;
        
        const comments = await Comment.findAll({
            where: { postId },
            order: [['createdAt', 'DESC']],
            limit: 3
        });

        return res.status(200).json({ comments });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching newest comments", error: error.message });
    }
}

export const getCommentDetails = async (req, res, next) => {
    try {
        const { id } = req.params;
        const comment = await Comment.findByPk(id, {
            include: [
                { model: userModel, attributes: ['id', 'name', 'email'] }, 
                { model: Post, attributes: ['id', 'title'] }
            ]
        });

        if (!comment) {
            return res.status(404).json({ message: "No comment found" });
        }

        return res.status(200).json({ comment });
    } catch (error) {
        return res.status(500).json({ message: "Error", error: error.message });
    }
}
