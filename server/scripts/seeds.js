
const MongoDBConnect = require('../config/MongoDBConnection');
const Users = require('../Models/Users');
const Tickets = require('../Models/Tickets');
const bcrypt = require('bcryptjs');

const seedData = async () => {
    try {
        // Connect to MongoDB
        await MongoDBConnect();

        // Create Demo User
        const hashedPassword = await bcrypt.hash('123456', 10);

        const user = await Users.create({
            name: 'Demo User',
            email: 'demo@nivaran.com',
            password: hashedPassword
        });

        // Create Sample Tickets
        await Tickets.create([
            {
                title: 'Unable to Login',
                description: 'Unable to login to my account.',
                priority: 'High',
                status: 'Open',
                user: user._id
            },
            {
                title: 'Dashboard Loading Issue',
                description: 'Dashboard is taking too long to load.',
                priority: 'Medium',
                status: 'In Progress',
                user: user._id
            },
            {
                title: 'Profile Update Issue',
                description: 'Unable to update profile details.',
                priority: 'Low',
                status: 'Resolved',
                user: user._id
            }
        ]);

        console.log('Sample data inserted successfully');

        process.exit(0);

    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};

seedData();
