export const COURSES = [
  { id: 'first_aid', title: 'First Aid', fee: 1500, duration: 'six-month', purpose: 'To provide first aid awareness and basic life support', content: ['Wounds and bleeding','Burns and fractures','Emergency scene management','Cardio-Pulmonary Resuscitation (CPR)','Respiratory distress (choking, blocked airway)']},
  { id: 'sewing', title: 'Sewing', fee: 1500, duration: 'six-month', purpose: 'Alterations and new garment tailoring services', content: ['Types of stitches','Threading a sewing machine','Sewing buttons, zips, hems and seams','Alterations','Designing and sewing new garments']},
  { id: 'landscaping', title: 'Landscaping', fee: 1500, duration: 'six-month', purpose: 'Landscaping services for new and established gardens', content: ['Indigenous and exotic plants and trees','Fixed structures','Balancing of plants and trees','Aesthetics of plant shapes and colours','Garden layout']},
  { id: 'life_skills', title: 'Life Skills', fee: 1500, duration: 'six-month', purpose: 'Skills to navigate basic life necessities', content: ['Opening a bank account','Basic labour law (know your rights)','Basic reading and writing literacy','Basic numeric literacy']},
  { id: 'child_minding', title: 'Child Minding', fee: 750, duration: 'six-week', purpose: 'Basic child and baby care', content: ['Birth to six-month needs','Seven-month to one year needs','Toddler needs','Educational toys']},
  { id: 'cooking', title: 'Cooking', fee: 750, duration: 'six-week', purpose: 'Prepare and cook nutritious family meals', content: ['Nutritional requirements for a healthy body','Types of protein, carbohydrates and vegetables','Planning meals','Tasty and nutritious recipes']},
  { id: 'garden_maintenance', title: 'Garden Maintenance', fee: 750, duration: 'six-week', purpose: 'Watering, pruning and planting knowledge', content: ['Water restrictions and watering requirements','Pruning and propagation','Planting techniques']},
];

export function getCourseById(id) {
  return COURSES.find(c => c.id === id);
}
