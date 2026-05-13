var _; //globals

describe("About Applying What We Have Learnt", function() {

  var products;

  beforeEach(function () {
    products = [
       { name: "Sonoma", ingredients: ["artichoke", "sundried tomatoes", "mushrooms"], containsNuts: false },
       { name: "Pizza Primavera", ingredients: ["roma", "sundried tomatoes", "goats cheese", "rosemary"], containsNuts: false },
       { name: "South Of The Border", ingredients: ["black beans", "jalapenos", "mushrooms"], containsNuts: false },
       { name: "Blue Moon", ingredients: ["blue cheese", "garlic", "walnuts"], containsNuts: true },
       { name: "Taste Of Athens", ingredients: ["spinach", "kalamata olives", "sesame seeds"], containsNuts: true }
    ];
  });

  /*********************************************************************************/

  it("given I'm allergic to nuts and hate mushrooms, it should find a pizza I can eat (imperative)", function () {

    var i,j,hasMushrooms, productsICanEat = [];

    
    for (i = 0; i < products.length; i+=1) {
        if (products[i].containsNuts === false) {
            hasMushrooms = false;
            for (j = 0; j < products[i].ingredients.length; j+=1) {
               if (products[i].ingredients[j] === "mushrooms") {
                  hasMushrooms = true;
               }
            }
            if (!hasMushrooms) productsICanEat.push(products[i]);
        }
    }

    expect(productsICanEat.length).toBe(1);
  });

  it("given I'm allergic to nuts and hate mushrooms, it should find a pizza I can eat (functional)", function () {

      var productsICanEat = [];

      /* solve using filter() & all() / any() */
      productsICanEat = products.filter(function(product) {
        return !product.containsNuts && !_(product.ingredients).any(function(ingredient) {
          return ingredient === "mushrooms";
        });
      });

      expect(productsICanEat.length).toBe(1);
  });

  /*********************************************************************************/

  it("should add all the natural numbers below 1000 that are multiples of 3 or 5 (imperative)", function () {

    var sum = 0;
    for(var i=1; i<1000; i+=1) {
      if (i % 3 === 0 || i % 5 === 0) {
        sum += i;
      }
    }

    expect(sum).toBe(233168);
  });

  it("should add all the natural numbers below 1000 that are multiples of 3 or 5 (functional)", function () {

    var sum = _.range(1, 1000).filter(function(x) {  /* try chaining range() and reduce() */
      return x % 3 === 0 || x % 5 === 0;
    }).reduce(function(acc, x) {
      return acc + x;
    }, 0);

    expect(sum).toBe(233168);
  });

  /*********************************************************************************/
   it("should count the ingredient occurrence (imperative)", function () {
    var ingredientCount = { "{ingredient name}": 0 };

    for (i = 0; i < products.length; i+=1) {
        for (j = 0; j < products[i].ingredients.length; j+=1) {
            ingredientCount[products[i].ingredients[j]] = (ingredientCount[products[i].ingredients[j]] || 0) + 1;
        }
    }

    expect(ingredientCount['mushrooms']).toBe(2);
  });

  it("should count the ingredient occurrence (functional)", function () {
    var ingredientCount = { "{ingredient name}": 0 };

    /* chain() together map(), flatten() and reduce() */
    ingredientCount = _(products).chain()
      .map(function(product) { return product.ingredients; })
      .flatten()
      .reduce(function(counts, ingredient) {
        counts[ingredient] = (counts[ingredient] || 0) + 1;
        return counts;
      }, {})
      .value();

    expect(ingredientCount['mushrooms']).toBe(2);
  });

  /*********************************************************************************/
  /* UNCOMMENT FOR EXTRA CREDIT */

/*
  it("should find the largest prime factor of a composite number", function () {
    function largestPrimeFactor(number) {
      var factor = 2;
      var lastFactor;
      while (number > 1) {
        if (number % factor === 0) {
          lastFactor = factor;
          while (number % factor === 0) {
            number /= factor;
          }
        }
        factor ++;
      }
      return lastFactor;
    }
    expect(largestPrimeFactor(12)).toBe(3);
  });

  it("should find the largest palindrome made from the product of two 3 digit numbers", function () {
    function isPalindrome(number) { var text = String(number); return text === text.split('').reverse().join(''); }
    var largest = 0;
    for (var i = 100; i < 1000; i++)
      for (var j = i; j < 1000; j++) {
        var product = i * j;
        if (product > largest && isPalindrome(product)) {
          largest = product;
        } 
      }
    expect(largest).toBe(906609);
  });

  it("should find the smallest number divisible by each of the numbers 1 to 20", function () {
    function smallestMultiple(number) {
      var multiple = 1;
      for (var i = 2; i <= number; i++) {
        multiple *= i / greatestCommonDivisor(multiple, i);
      }
      return multiple;
    }
    function greatestCommonDivisor(a, b) {
      while (b !== 0) { 
        var aux = b;
        b = a % b; 
        a = aux; 
      }
      return a;
    }
    expect(smallestMultiple(20)).toBe(232792560);
  });

  it("should find the difference between the sum of the squares and the square of the sums", function () {
    var nums = _.range(1, 11);
    var sumOfSquares = nums.reduce(function(acc, number) { return acc + number * number; }, 0);
    var squareOfSums = Math.pow(nums.reduce(function(acc, number) { return acc + number;}, 0), 2);

    expect(squareOfSums - sumOfSquares).toBe(2640);
  });

  it("should find the 10001st prime", function () {
    function isPrime(number) {
      if (number < 2) { return false; }
      for (var i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
          return false;
        }
      }
      return true;
    }

    var count = 0;
    var num = 1;
    while (count < 10001) { 
      num++; 
      if (isPrime(num)) {
        count++; 
      }
    }
    expect(num).toBe(104743);
  });
*/
});

