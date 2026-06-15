require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Room = require('./models/Room');
const Booking = require('./models/Booking');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Room.deleteMany({});
    await Booking.deleteMany({});

    // Create admin
    const salt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('Admin@123456', salt);
    const admin = await User.create({
      name: 'Hotel Admin',
      email: 'admin@hotel.com',
      password: adminPassword,
      role: 'admin',
      phone: '+91 8861373764'
    });
    console.log('Admin created:', admin.email);

    // Create sample users
    const userPassword = await bcrypt.hash('User@123456', salt);
    const users = await User.create([
      {
        name: 'Rahul Sharma',
        email: 'rahul@example.com',
        password: userPassword,
        phone: '+91 9876543211',
        address: { city: 'Mumbai', state: 'Maharashtra', country: 'India' }
      },
      {
        name: 'Priya Patel',
        email: 'priya@example.com',
        password: userPassword,
        phone: '+91 9876543212',
        address: { city: 'Delhi', state: 'Delhi', country: 'India' }
      },
      {
        name: 'Amit Kumar',
        email: 'amit@example.com',
        password: userPassword,
        phone: '+91 9876543213',
        address: { city: 'Bangalore', state: 'Karnataka', country: 'India' }
      },
      {
        name: 'Sneha Reddy',
        email: 'sneha@example.com',
        password: userPassword,
        phone: '+91 9876543214',
        address: { city: 'Hyderabad', state: 'Telangana', country: 'India' }
      }
    ]);
    console.log('Users created');

    // Create rooms
    const rooms = await Room.create([
      {
        name: 'Deluxe Ocean View',
        roomType: 'Deluxe',
        price: 4500,
        description: 'Experience luxury with breathtaking ocean views from your private balcony. This deluxe room features premium amenities and world-class comfort.',
        images: [
          'https://images.unsplash.com/photo-1611892480132-2a2de3bb0820?w=800',
          'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800'
        ],
        facilities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Room Service', 'Ocean View', 'Balcony'],
        capacity: 2,
        bedType: 'King',
        roomSize: '35 sqm',
        floor: 5,
        roomNumber: 'D-501',
        isAvailable: true,
        rating: 4.8
      },
      {
        name: 'Standard Comfort',
        roomType: 'Standard',
        price: 2500,
        description: 'A comfortable and well-appointed room perfect for budget-conscious travelers. All essential amenities for a pleasant stay.',
        images: [
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
          'https://images.unsplash.com/photo-1566665797739-1674de7a4210?w=800'
        ],
        facilities: ['WiFi', 'AC', 'TV', 'Room Service'],
        capacity: 2,
        bedType: 'Double',
        roomSize: '25 sqm',
        floor: 2,
        roomNumber: 'S-201',
        isAvailable: true,
        rating: 4.2
      },
      {
        name: 'Royal Suite',
        roomType: 'Suite',
        price: 12000,
        description: 'Our finest royal suite offering unparalleled luxury with a separate living area, premium furnishings, and exclusive butler service.',
        images: [
          'https://images.unsplash.com/photo-1578683010258-3a4f4b3b3b3b?w=800',
          'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'
        ],
        facilities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Room Service', 'Living Room', 'Jacuzzi', 'Butler Service', 'Balcony'],
        capacity: 4,
        bedType: 'King',
        roomSize: '75 sqm',
        floor: 10,
        roomNumber: 'SU-1001',
        isAvailable: true,
        rating: 4.9
      },
      {
        name: 'Luxury Penthouse',
        roomType: 'Luxury',
        price: 20000,
        description: 'The ultimate penthouse experience with panoramic city views, private terrace, premium amenities, and exclusive concierge service.',
        images: [
          'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=800',
          'https://images.unsplash.com/photo-1602002418816-5c0ae0c1b578?w=800'
        ],
        facilities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Room Service', 'Terrace', 'Jacuzzi', 'Concierge', 'Private Pool', 'Gym Access'],
        capacity: 4,
        bedType: 'King',
        roomSize: '120 sqm',
        floor: 15,
        roomNumber: 'L-1501',
        isAvailable: true,
        rating: 5.0
      },
      {
        name: 'Deluxe Garden View',
        roomType: 'Deluxe',
        price: 4000,
        description: 'Wake up to lush garden views in this elegantly appointed deluxe room with premium amenities and serene atmosphere.',
        images: [
          'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'
        ],
        facilities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Room Service', 'Garden View'],
        capacity: 2,
        bedType: 'Queen',
        roomSize: '32 sqm',
        floor: 3,
        roomNumber: 'D-301',
        isAvailable: true,
        rating: 4.6
      },
      {
        name: 'Standard City View',
        roomType: 'Standard',
        price: 2200,
        description: 'A cozy standard room with beautiful city views and all the essential amenities for a comfortable stay.',
        images: [
          'https://images.unsplash.com/photo-1566665797739-1674de7a4210?w=800'
        ],
        facilities: ['WiFi', 'AC', 'TV', 'City View'],
        capacity: 2,
        bedType: 'Twin',
        roomSize: '22 sqm',
        floor: 1,
        roomNumber: 'S-102',
        isAvailable: true,
        rating: 4.0
      },
      {
        name: 'Executive Suite',
        roomType: 'Suite',
        price: 9000,
        description: 'An executive suite designed for business and leisure travelers, featuring a dedicated workspace and luxurious living area.',
        images: [
          'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'
        ],
        facilities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Room Service', 'Living Room', 'Workspace', 'Balcony'],
        capacity: 3,
        bedType: 'King',
        roomSize: '60 sqm',
        floor: 8,
        roomNumber: 'SU-801',
        isAvailable: true,
        rating: 4.7
      },
      {
        name: 'Luxury Spa Room',
        roomType: 'Luxury',
        price: 15000,
        description: 'Indulge in our luxury spa room featuring an in-room spa bath, premium wellness amenities, and tranquil ambiance.',
        images: [
          'https://images.unsplash.com/photo-1602002418816-5c0ae0c1b578?w=800'
        ],
        facilities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Room Service', 'Spa Bath', 'Wellness Kit', 'Balcony', 'Yoga Mat'],
        capacity: 2,
        bedType: 'King',
        roomSize: '85 sqm',
        floor: 12,
        roomNumber: 'L-1201',
        isAvailable: true,
        rating: 4.9
      }
    ]);
    console.log('Rooms created');

    // Create sample bookings
    const bookings = [];
    const statuses = ['Pending', 'Accepted', 'Rejected', 'Cancelled', 'Completed'];

    for (let i = 0; i < 15; i++) {
      const user = users[Math.floor(Math.random() * users.length)];
      const room = rooms[Math.floor(Math.random() * rooms.length)];
      const checkIn = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
      const checkOut = new Date(checkIn.getTime() + (Math.floor(Math.random() * 5) + 1) * 24 * 60 * 60 * 1000);
      const numberOfDays = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      const subtotal = room.price * numberOfDays;
      const gst = subtotal * 0.03;
      const totalAmount = subtotal + gst;
      const status = statuses[Math.floor(Math.random() * statuses.length)];

      bookings.push({
        bookingId: `BK${Date.now() + i}`,
        user: user._id,
        room: room._id,
        checkIn,
        checkOut,
        numberOfDays,
        guests: Math.floor(Math.random() * 3) + 1,
        subtotal,
        gst,
        totalAmount,
        status,
        paymentStatus: status === 'Accepted' || status === 'Completed' ? 'Paid' : status === 'Cancelled' || status === 'Rejected' ? 'Refunded' : 'Pending',
        paymentMethod: ['Credit Card', 'Debit Card', 'UPI', 'Net Banking'][Math.floor(Math.random() * 4)],
        invoiceNumber: `INV-${Date.now() + i}`,
        createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
      });
    }

    await Booking.insertMany(bookings);
    console.log('Bookings created');

    console.log('\n--- Seed Data Summary ---');
    console.log('Admin: admin@hotel.com / Admin@123456');
    console.log('User: rahul@example.com / User@123456');
    console.log('Rooms: 8');
    console.log('Bookings: 15');
    console.log('Users: 4');
    console.log('------------------------\n');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seedData();
