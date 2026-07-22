const fs = require('fs');
let rules = fs.readFileSync('firestore.rules', 'utf8');

const target = `    function isValidIdea(data, userId) {
      return data.keys().hasAll(['title', 'description', 'category', 'priority', 'status', 'isPinned', 'createdAt', 'userId']) && 
             data.keys().size() <= 14 && 
             data.title is string && data.title.size() <= 150 && 
             data.description is string && data.description.size() <= 5000 && 
             data.category is string && data.category.size() <= 50 && 
             data.priority in ['low', 'medium', 'high'] && 
             data.status in ['raw', 'review', 'implemented'] && 
             data.isPinned is bool && 
             data.createdAt is number && 
             data.userId == userId && 
             (
               !('progress' in data) || 
                (data.progress is number && data.progress >= 0 && data.progress <= 100)
             ) &&
             (
               !('effort' in data) ||
               (data.effort in ['easy', 'medium', 'hard'])
             ) &&
             (
               !('impact' in data) ||
               (data.impact in ['low', 'medium', 'high'])
             ) &&
             (
               !('targetAudience' in data) ||
               (data.targetAudience is string && data.targetAudience.size() <= 200)
             ) &&
             (
               !('estimatedCost' in data) ||
               (data.estimatedCost is string && data.estimatedCost.size() <= 200)
             ) &&
             (
               !('tags' in data) ||
               (data.tags is list && data.tags.size() <= 10)
             );
    }`;

rules = rules.replace(/    function isValidIdea\([\s\S]*?\)\s*;/g, target); // wait, it's a block
rules = rules.replace(/    function isValidIdea\(data, userId\) {[\s\S]*?    }/g, target);

fs.writeFileSync('firestore.rules', rules);
