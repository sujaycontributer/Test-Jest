import { jest } from "@jest/globals";

// 1. Mock axios before importing
jest.unstable_mockModule("axios", () => ({
  default: { get: jest.fn() }
}));

// 2. Import the mocked axios (must be awaited!)
const axios = (await import("axios")).default;

// 3. Import the function under test (after mocking)
const { getProducts } = await import("./api.js");

test("getProducts fetches products", async () => {
  // Arrange
  const mockProducts = [{ id: 1, title: "Test Product" }];
  axios.get.mockResolvedValue({ data: mockProducts });

  // Act
  const products = await getProducts();

  // Assert
  expect(products).toEqual(mockProducts);
  expect(axios.get).toHaveBeenCalledWith("https://fakestoreapi.com/products");
});
