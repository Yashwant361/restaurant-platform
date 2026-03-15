import MenuItem from '../models/MenuItem.js'

// @desc    Get all menu items
// @route   GET /api/menu
// @access  Public
export const getAllMenuItems = async (req, res) => {
  try {
    const { category, available } = req.query

    const filter = {}
    if (category) filter.category = category
    if (available !== undefined) filter.available = available === 'true'

    const items = await MenuItem.find(filter).sort({ category: 1, createdAt: -1 })

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    })
  } catch (error) {
    console.error('Error fetching menu items:', error)
    res.status(500).json({
      success: false,
      message: 'Server error while fetching menu items',
      error: error.message,
    })
  }
}

// @desc    Get single menu item by ID
// @route   GET /api/menu/:id
// @access  Public
export const getMenuItemById = async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id)

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found',
      })
    }

    res.status(200).json({
      success: true,
      data: item,
    })
  } catch (error) {
    console.error('Error fetching menu item:', error)
    res.status(500).json({
      success: false,
      message: 'Server error while fetching menu item',
      error: error.message,
    })
  }
}

// @desc    Create a new menu item
// @route   POST /api/menu
// @access  Public (Admin in production)
export const createMenuItem = async (req, res) => {
  try {
    const { name, price, category, description, image, available } = req.body

    const item = await MenuItem.create({
      name,
      price,
      category,
      description,
      image,
      available,
    })

    res.status(201).json({
      success: true,
      message: 'Menu item created successfully',
      data: item,
    })
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message)
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages,
      })
    }
    console.error('Error creating menu item:', error)
    res.status(500).json({
      success: false,
      message: 'Server error while creating menu item',
      error: error.message,
    })
  }
}

// @desc    Update a menu item
// @route   PUT /api/menu/:id
// @access  Public (Admin in production)
export const updateMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Menu item updated successfully',
      data: item,
    })
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message)
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: messages,
      })
    }
    console.error('Error updating menu item:', error)
    res.status(500).json({
      success: false,
      message: 'Server error while updating menu item',
      error: error.message,
    })
  }
}

// @desc    Delete a menu item
// @route   DELETE /api/menu/:id
// @access  Public (Admin in production)
export const deleteMenuItem = async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id)

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Menu item not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Menu item deleted successfully',
      data: { id: req.params.id },
    })
  } catch (error) {
    console.error('Error deleting menu item:', error)
    res.status(500).json({
      success: false,
      message: 'Server error while deleting menu item',
      error: error.message,
    })
  }
}

// @desc    Seed demo menu data
// @route   POST /api/menu/seed
// @access  Public (remove in production)
export const seedMenuItems = async (req, res) => {
  try {
    await MenuItem.deleteMany({})

    const demoItems = [
      { name: 'Aloo Tikki', price: 60, category: 'Starters', description: 'Crispy spiced potato patties served with green chutney and sweet tamarind sauce.', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80', available: true },
      { name: 'Chicken Tikka', price: 160, category: 'Starters', description: 'Tender chicken marinated in yogurt and spices, grilled to smoky perfection in a tandoor.', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', available: true },
      { name: 'Paneer Tikka', price: 140, category: 'Starters', description: 'Marinated cottage cheese cubes grilled with peppers and onions, served with mint chutney.', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', available: true },
      { name: 'Samosa (2 pcs)', price: 30, category: 'Starters', description: 'Flaky golden pastry filled with spiced potatoes and peas, a classic street food.', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80', available: true },
      { name: 'Dal Makhani', price: 130, category: 'Main Course', description: 'Slow-cooked black lentils in a rich, buttery tomato sauce garnished with fresh cream.', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80', available: true },
      { name: 'Butter Chicken', price: 190, category: 'Main Course', description: 'Tender chicken pieces in a velvety mildly spiced tomato-cream gravy.', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80', available: true },
      { name: 'Mutton Rogan Josh', price: 220, category: 'Main Course', description: 'Kashmiri-style slow-cooked mutton in an intensely flavored whole spice gravy.', image: 'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=400&q=80', available: true },
      { name: 'Chana Masala', price: 110, category: 'Main Course', description: 'Hearty chickpeas simmered in a tangy onion-tomato masala with cumin.', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80', available: true },
      { name: 'Paneer Butter Masala', price: 160, category: 'Paneer', description: 'Silky tomato-cashew gravy enveloping fresh cottage cheese cubes with cream.', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80', available: true },
      { name: 'Shahi Paneer', price: 170, category: 'Paneer', description: 'Royal Mughlai preparation with paneer in a fragrant cashew-cream sauce.', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', available: true },
      { name: 'Palak Paneer', price: 150, category: 'Paneer', description: 'Fresh cottage cheese cubes in a vibrant, spiced spinach puree.', image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=400&q=80', available: true },
      { name: 'Kadai Paneer', price: 155, category: 'Paneer', description: 'Paneer cooked in a robust kadai masala with capsicum and fresh tomatoes.', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80', available: true },
      { name: 'Chicken Biryani', price: 180, category: 'Biryani', description: 'Aromatic basmati rice layered with tender chicken, whole spices and saffron.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', available: true },
      { name: 'Mutton Biryani', price: 220, category: 'Biryani', description: 'Slow-cooked mutton on the bone with fragrant basmati rice and kewra.', image: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=400&q=80', available: true },
      { name: 'Veg Biryani', price: 140, category: 'Biryani', description: 'A celebration of seasonal vegetables and aromatic spices in basmati rice.', image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&q=80', available: true },
      { name: 'Egg Biryani', price: 160, category: 'Biryani', description: 'Fluffy basmati rice with spiced boiled eggs and crispy fried onions.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', available: true },
      { name: 'Veg Manchurian', price: 120, category: 'Chinese', description: 'Crispy vegetable dumplings tossed in a tangy Indo-Chinese sauce.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80', available: true },
      { name: 'Chicken Fried Rice', price: 140, category: 'Chinese', description: 'Wok-tossed rice with tender chicken, vegetables and soy sauce.', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80', available: true },
      { name: 'Hakka Noodles', price: 110, category: 'Chinese', description: 'Stir-fried noodles with crunchy vegetables and soy sauce.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80', available: true },
      { name: 'Chilli Paneer', price: 150, category: 'Chinese', description: 'Crispy-fried paneer tossed with bell peppers in a spicy garlicky sauce.', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80', available: true },
      { name: 'Mango Lassi', price: 60, category: 'Beverages', description: 'Thick creamy yogurt blended with sweet Alphonso mangoes and cardamom.', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80', available: true },
      { name: 'Masala Chai', price: 25, category: 'Beverages', description: 'Spiced milk tea brewed with ginger, cardamom and cinnamon.', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=80', available: true },
      { name: 'Fresh Lime Soda', price: 40, category: 'Beverages', description: 'Refreshing soda with freshly squeezed lime juice and black salt.', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80', available: true },
      { name: 'Rose Sharbat', price: 50, category: 'Beverages', description: 'Chilled rose-flavored drink with basil seeds, a traditional summer cooler.', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400&q=80', available: true },
    ]

    const seeded = await MenuItem.insertMany(demoItems)

    res.status(201).json({
      success: true,
      message: `✅ Seeded ${seeded.length} menu items successfully`,
      count: seeded.length,
    })
  } catch (error) {
    console.error('Error seeding data:', error)
    res.status(500).json({
      success: false,
      message: 'Error seeding menu data',
      error: error.message,
    })
  }
}
