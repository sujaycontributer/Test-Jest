// Import the functions you want to test
import  {sum, subtract} from './sum.js'
 
// Use describe to group tests for the 'sum' function
describe('sum', () => {
  test('adds 1 + 2 to equal 3', () => {
    // Act: Call the function you are testing
    const result = sum(1, 2);

    // Assert: Use expect and a matcher to verify the result
    expect(result).toBe(3);
  });
  
  test('adds negative numbers correctly', () => {
    expect(sum(-1, -5)).toBe(-6);
  });
});

// Create another test suite for the 'subtract' function
describe('subtract', () => {
  test('subtracts 5 from 10 to equal 5', () => {
    expect(subtract(10, 5)).toBe(5);
  });
});