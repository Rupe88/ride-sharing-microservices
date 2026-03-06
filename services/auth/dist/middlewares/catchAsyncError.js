const catchAsyncError = (handler) => {
    return async (req, res, next) => {
        try {
            await handler(req, res, next);
        }
        catch (error) {
            console.error('Error in async handler:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }
    };
};
export default catchAsyncError;
