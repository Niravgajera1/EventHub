
export const flattenCategories = (allCategories) => {
  if (!Array.isArray(allCategories)) {
    throw new TypeError("Expected an array as input");
  }
  const transformedCategories = [];

  // Iterate through each category
  allCategories.forEach(category => {
    // Push the main category to the transformed array
    transformedCategories.push({
      _id: category._id,
      parent: category.parent,
      status: category.status,
      color: category.color,
      category_name: category.category_name,
      categoryImage: category.categoryImage,
    });

    // Iterate through children and modify their names
    category.children.forEach(child => {
      transformedCategories.push({
        _id: child._id,
        parent: category._id,
        status: child.status,
        color: child.color,
        category_name: `- ${child.category_name}`, // Prefix with --
        categoryImage: child.categoryImage,
      });
    });
  });

  return transformedCategories;
}
export const extractHierarchy = (data, level = 0) => {
  if (!Array.isArray(data)) {
    return [];
  }
  const result = [];

  data.forEach((item) => {
    const { _id, category_name, parent_category, ...children } = item;

    // Construct displayName with hyphens based on level
    const displayName = `${"-".repeat(level)}${category_name}`;

    const cleanedName = category_name?.trim().replace(/^[-\s]+/, "");

    result.push({
      id: _id,
      category_name: displayName,
      level,
      parentId: parent_category,
      label: cleanedName,
    });

    Object.keys(children).forEach((key) => {
      if (Array.isArray(children[key])) {
        result.push(...extractHierarchy(children[key], level + 1));
      }
    });
  });

  return result;
};
