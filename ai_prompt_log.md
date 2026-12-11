# 1. Tạo cho tôi test case tương tự (copy test case mẫu)
## Response
// Case 1: Đủ điều kiện vay
const testUser1 = {
    isActive: true,
    age: 25,
    income: 15000000,
    creditScore: 650,
    hasBadDebt: false
};

// Case 2: Người dùng chưa kích hoạt tài khoản
const testUser2 = {
    isActive: false,
    age: 25,
    income: 15000000,
    creditScore: 650,
    hasBadDebt: false
};

// Case 3: Chưa đủ tuổi vay
const testUser3 = {
    isActive: true,
    age: 17,
    income: 15000000,
    creditScore: 650,
    hasBadDebt: false
};

// Case 4: Thu nhập thấp
const testUser4 = {
    isActive: true,
    age: 25,
    income: 5000000,
    creditScore: 650,
    hasBadDebt: false
};

// Case 5: Điểm tín dụng thấp
const testUser5 = {
    isActive: true,
    age: 25,
    income: 15000000,
    creditScore: 400,
    hasBadDebt: false
};

// Case 6: Có nợ xấu
const testUser6 = {
    isActive: true,
    age: 25,
    income: 15000000,
    creditScore: 650,
    hasBadDebt: true
};

// Case 7: Đáp ứng tất cả điều kiện ở mức biên
const testUser7 = {
    isActive: true,
    age: 18,
    income: 10000000,
    creditScore: 600,
    hasBadDebt: false
};

# Không dùng AI ngoài tạo test cases