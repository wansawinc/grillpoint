"use client";

import { motion } from "framer-motion";
import { Pizza, Flame, Award, Coffee, Disc } from "lucide-react";

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const menuData = [
    {
      category: "Gourmet Pizzas",
      icon: <Pizza className="text-orange-500" size={32} />,
      items: [
        { name: "Margherita Supreme", desc: "Fresh tomatoes, mozzarella, basil leaves" },
        { name: "Farmhouse Special", desc: "Capsicum, onion, tomatoes, mushrooms" },
        { name: "Spicy Paneer Tikka", desc: "Tandoori paneer, red paprika, mint mayo" },
        { name: "Chicken Dominator", desc: "Grilled chicken, chicken sausage, hot spices" },
      ]
    },
    {
      category: "Signature Chicken",
      icon: <Flame className="text-orange-500" size={32} />,
      items: [
        { name: "Afghani Chicken", desc: "Rich cashew nut sauce with delicate spices" },
        { name: "Tandoori Chicken", desc: "Classic smoky charred chicken with our secret marinade" },
        { name: "Crispy Fried Chicken", desc: "Golden brown, ultra-crispy outside, juicy inside" },
        { name: "Roasted Chicken", desc: "Slow-roasted to perfection with herb butter" },
      ]
    },
    {
      category: "Steaming Momos",
      icon: <Award className="text-orange-500" size={32} />,
      items: [
        { name: "Classic Veg Momos", desc: "Fresh finely chopped vegetables with garlic" },
        { name: "Juicy Chicken Momos", desc: "Minced chicken, ginger, and spring onions" },
        { name: "Paneer & Cheese Momos", desc: "Melted cheese with soft paneer filling" },
        { name: "Fried Schezwan Momos", desc: "Crispy fried and tossed in fiery Schezwan sauce" },
      ]
    },
    {
      category: "Sides & Fries",
      icon: <Disc className="text-orange-500" size={32} />,
      items: [
        { name: "Classic Salted Fries", desc: "Crispy golden potato fries" },
        { name: "Peri Peri Fries", desc: "Tossed in spicy and tangy Peri Peri seasoning" },
        { name: "Cheesy Loaded Fries", desc: "Topped with liquid cheese and jalapenos" },
        { name: "Garlic Bread Sticks", desc: "Freshly baked with garlic butter and herbs" },
      ]
    }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent"
          >
            Our Menu
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-neutral-400"
          >
            Explore our wide variety of fast food and delicacies, prepared fresh with the finest ingredients.
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto"
        >
          {menuData.map((section, idx) => (
            <motion.div variants={itemVariants} key={idx} className="glass-card rounded-[2rem] p-8 relative overflow-hidden group">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-colors" />
              
              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center border border-orange-500/20 shadow-[0_0_20px_rgba(234,88,12,0.1)]">
                  {section.icon}
                </div>
                <h2 className="text-3xl font-bold text-white">{section.category}</h2>
              </div>

              <div className="space-y-6 relative z-10">
                {section.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="group/item">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-orange-500 group-hover/item:scale-150 transition-transform" />
                      <h3 className="text-xl font-semibold text-neutral-200 group-hover/item:text-white transition-colors">{item.name}</h3>
                    </div>
                    <p className="text-neutral-500 mt-1 pl-5 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
