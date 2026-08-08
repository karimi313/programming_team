const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const User = require('./models/User');
const Project = require('./models/Project');
const Message = require('./models/Message');
const ChatRoom = require('./models/ChatRoom');
const connectDB = require('./config/db');

connectDB();

const users = [
  {
    name: 'محمد رضوان',
    email: 'rezwan@example.com',
    password: '123456',
    avatar: '/uploads/myPicture.JPG',
    bio: 'توسعه‌دهنده فول‌استک با ۵ سال تجربه',
    skills: ['React', 'Node.js', 'MongoDB'],
    experienceLevel: 'Senior',
    role: 'admin',
    isActive: true,
    projectsCount: 8,
    rating: 4.9,
  },
  {
    name: 'رامین سعیدی',
    email: 'ramin@example.com',
    password: '123456',
    avatar: '/uploads/saeedi.jpeg',
    bio: 'متخصص فرانت‌اند و UI/UX',
    skills: ['React', 'JavaScript', 'CSS'],
    experienceLevel: 'Mid-Level',
    role: 'user',
    isActive: true,
    projectsCount: 5,
    rating: 4.5,
  },
  {
    name: 'فدیر یلمه',
    email: 'qadeer@example.com',
    password: '123456',
    avatar: '/uploads/yolme.jpg',
    bio: 'برنامه‌نویس بک‌اند و معمار سیستم',
    skills: ['Node.js', 'Express', 'MongoDB', 'Python'],
    experienceLevel: 'Senior',
    role: 'moderator',
    isActive: true,
    projectsCount: 10,
    rating: 4.8,
  },
  {
    name: 'مریم نوروزی',
    email: 'maryam@example.com',
    password: '123456',
    avatar: '/uploads/maryam.jpg',
    bio: 'مدیر پروژه و توسعه‌دهنده ارشد',
    skills: ['React', 'Laravel', 'PHP'],
    experienceLevel: 'Lead',
    role: 'admin',
    isActive: true,
    projectsCount: 15,
    rating: 5.0,
  },
];

const projects = [
  {
    title: 'پلتفورم تشخیص امراض قلبی با استفاده از ML',
    description: 'پلتفرم کامل فروشگاهی با پنل ادمین، پرداخت آنلاین و سیستم پیگیری سفارشات',
    technologies: ['React', 'Flask', 'FlaskSQLSchemy', 'bootstrap'],
    githubLink: 'https://github.com/team/HHMP',
    demoLink: 'https://Heart-H-M-P.com',
    thumbnail: '/uploads/Dashboard.png',
    status: 'approved',
    rating: 4.7,
    views: 150,
  },
  {
    title: 'اپلیکشن تیم برنانه نویسی',
    description: 'ابزار مدیریت تسک‌ها، زمان‌بندی و همکاری تیمی با چت زنده',
    technologies: ['React', 'Express.js', 'MongoDB', 'Node.js', 'Socket.io'],
    githubLink: 'https://github.com/team/project-manager',
    demoLink: 'https://demo-pm.com',
    thumbnail: '/uploads/Programming Team.png',
    status: 'approved',
    rating: 4.5,
    views: 98,
  },
  {
    title: 'سیستم تحلیل داده‌های فروش',
    description: 'داشبورد تحلیلی با نمودارهای تعاملی و گزارش‌گیری خودکار',
    technologies: ['React', 'Node.js', 'Express.js', 'MySQL'],
    githubLink: 'https://github.com/team/sales-analytics',
    demoLink: 'https://demo-analytics.com',
    thumbnail: '/uploads/CMS.png',
    status: 'pending',
    rating: 0,
    views: 20,
  },
  {
    title: 'ویب سایت فروشگاه موتر محمدی',
    description: 'ویب سایت موتر فروشی با قابلیت  دوزبانه و کاملا  ریسپانسیو',
    technologies: ['React', 'CSS', 'JavaScript'],
    githubLink: 'https://github.com/team/CarStoreProject',
    thumbnail: '/uploads/landing.png',
    status: 'approved',
    rating: 4.2,
    views: 75,
  },
];

const messages = [
  { room: 'general', content: 'سلام به همه! تیم جدید رو خوش‌آمد می‌گم 🎉', type: 'text' },
  { room: 'general', content: 'چه خبر؟ کی شروع می‌کنیم پروژه جدید رو؟', type: 'text' },
  { room: 'general', content: 'من آماده‌ام. منتظر تسک‌ها هستم.', type: 'text' },
  { room: 'project-1', content: 'تیم پروژه فروشگاهی، جلسه امروز ساعت ۴.', type: 'text' },
  { room: 'project-1', content: 'مدارک تحلیل رو آپلود کردم. لطفاً بررسی کنید.', type: 'text' },
  { room: 'project-2', content: 'کیفیت کدها رو چک کنید. باید ریفکتور بشه.', type: 'text' },
  { room: 'general', content: 'تبریک به همه! پروژه فروشگاهی به مرحله تست رسید 🚀', type: 'text' },
];

const chatRooms = [
  { name: 'عمومی تیم', type: 'public' },
  { name: 'پروژه فروشگاه', type: 'group' },
  { name: 'پروژه تحلیل داده', type: 'group' },
];

const seedDatabase = async () => {
  try {
    await User.deleteMany({});
    await Project.deleteMany({});
    await Message.deleteMany({});
    await ChatRoom.deleteMany({});
    console.log('🗑️ داده‌های قبلی پاک شدند.');

    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const salt = await bcrypt.genSalt(12);
        const hashed = await bcrypt.hash(user.password, salt);
        return { ...user, password: hashed };
      })
    );

    const createdUsers = await User.insertMany(hashedUsers);
    console.log(`✅ ${createdUsers.length} کاربر اضافه شدند.`);

    const userIds = createdUsers.map((u) => u._id);

    const projectsWithAuthors = projects.map((project, index) => {
      const authorIndex = index % userIds.length;
      const members = [
        userIds[authorIndex],
        userIds[(authorIndex + 1) % userIds.length],
        userIds[(authorIndex + 2) % userIds.length],
      ];
      return { ...project, author: userIds[authorIndex], members };
    });

    const createdProjects = await Project.insertMany(projectsWithAuthors);
    console.log(`✅ ${createdProjects.length} پروژه اضافه شدند.`);

    const messagesWithSenders = messages.map((msg, index) => ({
      ...msg,
      sender: userIds[index % userIds.length],
      readBy: [userIds[index % userIds.length]],
    }));

    await Message.insertMany(messagesWithSenders);
    console.log(`✅ ${messages.length} پیام اضافه شدند.`);

    const roomsWithMembers = chatRooms.map((room, index) => {
      const members = [];
      const count = 3 + (index % 3);
      for (let i = 0; i < Math.min(count, userIds.length); i++) {
        members.push(userIds[(index + i) % userIds.length]);
      }
      return { ...room, members, admin: userIds[index % userIds.length] };
    });

    await ChatRoom.insertMany(roomsWithMembers);
    console.log(`✅ ${chatRooms.length} اتاق چت اضافه شدند.`);

    console.log('🎉 تمام داده‌ها با موفقیت در دیتابیس ذخیره شدند.');
    process.exit(0);
  } catch (error) {
    console.error('❌ خطا:', error);
    process.exit(1);
  }
};

seedDatabase();