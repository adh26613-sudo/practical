def find_maximum(numbers):
    # Initialize the maximum with the first number
    max_number = numbers[0]
    for num in numbers:
        if num > max_number:
            max_number = num
    return max_number

# Get input from the user
input_string = input("Enter numbers separated by spaces: ")
# Convert the string input to a list of integers
number_list = list(map(int, input_string.split()))

# Find and print the maximum number
maximum = find_maximum(number_list)
print("The maximum number is:", maximum)
