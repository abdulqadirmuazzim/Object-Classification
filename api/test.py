from functools import reduce

nums = [i for i in range(1, 5)]
print(nums)

product = reduce(lambda x, y: x * y, nums)

print(product)


def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)


print(factorial(4))


def countdown(n):
    while n > 0:
        yield n
        n -= 1
        for num in countdown(3):
            print(num)


countdown(3)
