const Player = require('../Models/Player');

exports.createPlayer = async (requestAnimationFrame, res) =>{
    try {
        const Player = await Player.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Player created Successfully',
            data: player
        });

    } catch (error){
        if (error.name == 'ValidationError'){
            const messages = Object.values(error,errors).map(err => err.message);

            return res.status(400).json({
                success: false,
                message: 'Validation Error',
                error: messages
            })
        }

        if(error.code === 11000){
            const field = Object.keys(error.keyPattern)[0];

            return res.status(400).json({
                success: false,
                message: `${field} already exists.`
            });
        }
        res.status(500).json({
            success: false,
            message: 'Server has failed',
            error: error.message
        })

    }


}