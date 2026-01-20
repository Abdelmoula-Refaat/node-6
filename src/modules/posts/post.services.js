import { Post } from '../../DB/models/post.model.js';
import { userModel } from '../../DB/models/user.model.js';
import { Comment } from '../../DB/models/comment.model.js';
import { sequelize } from '../../DB/connectionDB.js';

export const createPost = async (req, res, next) => {
    try {
        const { title, content, userId } = req.body;
    
        const post = new Post({ title, content, userId });
        await post.save();
        
        return res.status(201).json({ message: "Post created successfully", post });
    } catch (error) {
        return res.status(500).json({ message: "Error creating post", error: error.message });
    }
}

export const deletePost = async (req, res, next) => {
    try {
        const { postId } = req.params;
        const { userId } = req.body;

        const post = await Post.findByPk(postId);
        if (!post) {
           return res.status(404).json({ message: "Post not found" });
        }

        if (post.userId != userId) {
            return res.status(403).json({ message: "You are not authorized to delete this post" });
        }

        await post.destroy(); 
        return res.status(200).json({ message: "Post deleted" });

    } catch (error) {
        return res.status(500).json({ message: "Error deleting post", error: error.message });
    }
}

export const getPostsDetails = async (req, res, next) => {
    try {
        const posts = await Post.findAll({
            attributes: ['id', 'title'],
            include: [
                {
                    model: userModel,
                    attributes: ['id', 'name']
                },
                {
                    model: Comment,
                    attributes: ['id', 'content']
                }
            ]
        });
        return res.status(200).json({ posts });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching posts", error: error.message });
    }
}

export const getPostsWithCommentCount = async (req, res, next) => {
    try {
       
        const posts = await Post.findAll({
            attributes: [
                'id', 
                'title',
                [sequelize.fn('COUNT', sequelize.col('Comments.id')), 'commentCount'] 
            ],
            include: [
                {
                    model: Comment,
                    attributes: [] 
                }
            ],
            group: ['Post.id']
        });
        return res.status(200).json({ posts });
    } catch (error) {
        return res.status(500).json({ message: "Error fetching comment counts", error: error.message });
    }
}
