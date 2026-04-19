// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
const getCourses = async (req, res) => {
  try {
    // Mock data - replace with actual database query
    const courses = [
      {
        id: 1,
        name: 'Web Development Bootcamp',
        description: 'Learn HTML, CSS, JavaScript, React, Node.js and more',
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
        category: 'Web Development',
        level: 'Beginner',
        price: 4999,
      },
      {
        id: 2,
        name: 'Data Science with Python',
        description: 'Master data analysis, visualization, and machine learning',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
        category: 'Data Science',
        level: 'Intermediate',
        price: 5999,
      },
      {
        id: 3,
        name: 'UI/UX Design Masterclass',
        description: 'Create beautiful and user-friendly interfaces',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
        category: 'Design',
        level: 'Beginner',
        price: 3999,
      },
      {
        id: 4,
        name: 'Digital Marketing',
        description: 'Learn SEO, social media marketing, and content strategy',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
        category: 'Business',
        level: 'Beginner',
        price: 2999,
      },
      {
        id: 5,
        name: 'Mobile App Development',
        description: 'Build iOS and Android apps with React Native',
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
        category: 'Web Development',
        level: 'Advanced',
        price: 6999,
      },
      {
        id: 6,
        name: 'Machine Learning A-Z',
        description: 'Deep dive into ML algorithms and neural networks',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800',
        category: 'Data Science',
        level: 'Advanced',
        price: 7999,
      },
    ];

    res.status(200).json(courses);
  } catch (error) {
    console.error('Get courses error:', error.message);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

module.exports = { getCourses };
