const Course = require('../../models/Course');

describe('Course Model Validation', () => {
  it('should require title, description, and instructor', () => {
    const course = new Course({});
    const error = course.validateSync();
    expect(error.errors['title']).toBeDefined();
    expect(error.errors['description']).toBeDefined();
    expect(error.errors['instructor']).toBeDefined();
  });
});