/**
 * HỆ THỐNG THẨM ĐỊNH TÍN DỤNG - EASYLOAN (LEGACY CODE)
 * Tình trạng: Lỗi Arrow Anti-Pattern (if-else lồng nhau quá sâu).
 */
function verifyLoanEligibility(user) {
    if (user.hasBadDebt === true) {
        return "Từ chối: Khách hàng đang có nợ xấu";
    }

    if (user.creditScore <= 600) {
        return "Từ chối: Điểm tín dụng quá thấp";
    }

    if (user.income < 10000000) {
        return "Từ chối: Thu nhập không đủ điều kiện";
    }

    if (user.age < 18) {
        return "Từ chối: Khách hàng chưa đủ tuổi";
    }

    if (user.isActive === false) {
        return "Từ chối: Tài khoản đang bị khóa hoặc chưa kích hoạt";
    }

    return "Thành công: Đủ điều kiện vay vốn";

}

// --- KHU VỰC THỬ NGHIỆM CỦA HỌC VIÊN ---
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

const testCases = [
    testUser1,
    testUser2,
    testUser3,
    testUser4,
    testUser5,
    testUser6,
    testUser7
];

testCases.forEach((user, index) => {
    console.log(
        `Test case ${index + 1}:`,
        verifyLoanEligibility(user)
    );
});

// Result
// Test case 1: Thành công: Đủ điều kiện vay vốn
// Test case 2: Từ chối: Tài khoản đang bị khóa hoặc chưa kích hoạt
// Test case 3: Từ chối: Khách hàng chưa đủ tuổi
// Test case 4: Từ chối: Thu nhập không đủ điều kiện
// Test case 5: Từ chối: Điểm tín dụng quá thấp
// Test case 6: Từ chối: Khách hàng đang có nợ xấu
// Test case 7: Từ chối: Điểm tín dụng quá thấp

