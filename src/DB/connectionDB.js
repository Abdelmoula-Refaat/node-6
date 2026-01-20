import { sequelize } from './sequelize.js';
import { userModel } from './models/user.model.js';
import { Post } from './models/post.model.js';
import { Comment } from './models/comment.model.js';

export { sequelize }; 

export const connectionDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        userModel.hasMany(Post, { 
            foreignKey: 'userId',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE'
        });
        Post.belongsTo(userModel, { foreignKey: 'userId' });

        userModel.hasMany(Comment, { 
            foreignKey: 'userId',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE'
        });
        Comment.belongsTo(userModel, { foreignKey: 'userId' });

        Post.hasMany(Comment, { 
            foreignKey: 'postId',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE'
        });
        Comment.belongsTo(Post, { foreignKey: 'postId' });

        await sequelize.sync({ alter: true });
        console.log('All models were synchronized successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}
