text = "list comprehenzsion in pythons are poerful"
vowels = "aeiouAEIOU"

# Remove vowels using list comprehension
no_vowels = ''.join([char for char in text if char not in vowels])

print("Original Text:", text)
print("Text without vowels:", no_vowels)
