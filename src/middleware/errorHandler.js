export const sequelizeErrorHandler = (error, req, res, next) => {
  // Handle Sequelize errors
  if (error.name && error.name.includes('Sequelize')) {
    let statusCode = 500;
    let response = {
      success: false,
      error: 'Database error'
    };
    
    switch (error.name) {
      case 'SequelizeUniqueConstraintError':
        statusCode = 409;
        response = {
          success: false,
          error: 'Duplicate entry',
          details: error.errors.map(err => ({
            field: err.path,
            message: err.message,
            value: err.value
          }))
        };
        break;
        
      case 'SequelizeValidationError':
        statusCode = 400;
        response = {
          success: false,
          error: 'Validation failed',
          details: error.errors.map(err => ({
            field: err.path,
            message: err.message,
            type: err.validatorKey || err.type
          }))
        };
        break;
        
      case 'SequelizeForeignKeyConstraintError':
        statusCode = 400;
        response = {
          success: false,
          error: 'Referenced record does not exist',
          message: error.message
        };
        break;
        
      default:
        response.message = error.message;
    }
    
    return res.status(statusCode).json(response);
  }
  
  // Pass to default error handler
  next(error);
};
