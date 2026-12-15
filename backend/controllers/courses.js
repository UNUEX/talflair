// После аутентификации в middleware
course.author = req.user._id;
course.authorType = req.user.type;