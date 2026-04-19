// @desc    Get dashboard data (protected)
// @route   GET /api/dashboard
// @access  Private
const getDashboard = async (req, res) => {
  try {
    // Dummy dashboard data
    const dashboardData = [
      {
        title: 'Total Users',
        description: 'Number of registered users on the platform.',
        value: 1240,
      },
      {
        title: 'Active Sessions',
        description: 'Users currently logged in and active.',
        value: 87,
      },
      {
        title: 'Revenue',
        description: 'Total revenue generated this month.',
        value: '$24,500',
      },
      {
        title: 'Pending Orders',
        description: 'Orders awaiting processing or shipment.',
        value: 35,
      },
    ];

    res.status(200).json({
      message: 'Dashboard data fetched successfully',
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
      },
      data: dashboardData,
    });
  } catch (error) {
    console.error('Dashboard error:', error.message);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

module.exports = { getDashboard };
