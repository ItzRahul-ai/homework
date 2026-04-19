// @desc    Get all gallery images
// @route   GET /api/gallery
// @access  Public
const getGallery = async (req, res) => {
  try {
    // Mock data - replace with actual database query
    const images = [
      {
        id: 1,
        title: 'Campus View',
        image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
      },
      {
        id: 2,
        title: 'Student Activities',
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
      },
      {
        id: 3,
        title: 'Graduation Ceremony',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800',
      },
      {
        id: 4,
        title: 'Library',
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800',
      },
      {
        id: 5,
        title: 'Computer Lab',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
      },
      {
        id: 6,
        title: 'Sports Day',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
      },
      {
        id: 7,
        title: 'Cultural Event',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800',
      },
      {
        id: 8,
        title: 'Workshop',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      },
    ];

    res.status(200).json(images);
  } catch (error) {
    console.error('Get gallery error:', error.message);
    res.status(500).json({ message: 'Server error. Please try again.' });
  }
};

module.exports = { getGallery };
