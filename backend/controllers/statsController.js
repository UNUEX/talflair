// controllers/statsController.js
const User = require('../models/User');
const LegalEntity = require('../models/LegalEntity');

exports.incrementCompletedProjects = async (userId, userType) => {
  try {
    let Model;
    if (userType === 'legal') {
      Model = LegalEntity;
    } else {
      Model = User;
    }

    await Model.findByIdAndUpdate(
      userId,
      { 
        $inc: { 
          completedProjects: 1,
          totalProjects: 1 
        }
      }
    );
  } catch (error) {
    console.error('Ошибка при обновлении счетчика проектов:', error);
  }
};

exports.updateProjectRating = async (userId, userType, newRating) => {
  try {
    let Model;
    if (userType === 'legal') {
      Model = LegalEntity;
    } else {
      Model = User;
    }

    const user = await Model.findById(userId);
    if (!user) return;

    // Простое обновление рейтинга (можно сделать более сложную логику)
    const currentRating = user.rating || 0;
    const newAverageRating = (currentRating + newRating) / 2;
    
    await Model.findByIdAndUpdate(
      userId,
      { 
        $set: { rating: newAverageRating } 
      }
    );
  } catch (error) {
    console.error('Ошибка при обновлении рейтинга:', error);
  }
};