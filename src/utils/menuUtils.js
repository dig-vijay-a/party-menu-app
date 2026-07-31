import { menuData } from '../data/menuData';

export const filterMenuItems = ({ category, diet, name }) => {
  return menuData.filter((item) => {
    let matchesCategory = true;
    let matchesDiet = true;
    let matchesName = true;

    if (category && category.toLowerCase() !== 'all') {
      matchesCategory = item.category.toLowerCase() === category.toLowerCase();
    }

    if (diet && diet.toLowerCase() !== 'all') {
      if (diet.toLowerCase() === 'veg') {
        matchesDiet = item.isVeg === true;
      } else if (diet.toLowerCase() === 'non-veg' || diet.toLowerCase() === 'nonveg') {
        matchesDiet = item.isVeg === false;
      }
    }

    if (name) {
      matchesName = item.name.toLowerCase().includes(name.toLowerCase());
    }

    return matchesCategory && matchesDiet && matchesName;
  });
};

export const getMenuItemById = (id) => {
  return menuData.find((item) => item.id === parseInt(id, 10));
};
