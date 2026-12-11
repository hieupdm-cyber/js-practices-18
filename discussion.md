# DEFENSE LOG – EASYLOAN
## Refactoring: Nested If-Else → Guard Clauses

### 1. Hiểu code Legacy và mục tiêu Refactoring

**Câu 1: Tại sao em quyết định Refactoring đoạn code gốc?**

Trả lời: Code gốc có 5 tầng if-else lồng nhau (Arrow Anti-Pattern), khiến code khó đọc, khó bảo trì và khó mở rộng. Em sử dụng Guard Clauses để làm phẳng cấu trúc điều kiện.

**Câu 2: Arrow Anti-Pattern là gì?**

Trả lời: Là tình trạng các câu lệnh điều kiện lồng nhau quá nhiều tầng, khiến code có hình dạng giống mũi tên. Điều này làm giảm khả năng đọc hiểu và bảo trì.

**Câu 3: Nguyên tắc quan trọng nhất khi Refactoring code Legacy là gì?**

Trả lời: Behavior Preservation (bảo toàn hành vi). Code mới phải tạo ra kết quả giống code cũ với cùng một dữ liệu đầu vào.

### 2. Guard Clauses và Condition Inversion

**Câu 4: Guard Clauses là gì?**

Trả lời: Guard Clauses là kỹ thuật kiểm tra các trường hợp không hợp lệ trước và sử dụng return để kết thúc hàm ngay khi phát hiện lỗi.

**Câu 5: Tại sao em không cần sử dụng else trong code mới?**

Trả lời: Vì return sẽ kết thúc toàn bộ hàm ngay lập tức. Các đoạn code phía sau chỉ được thực hiện khi những điều kiện trước đó không thỏa mãn.

**Câu 6: Tại sao em phải đảo ngược điều kiện logic?**

Trả lời: Vì code gốc kiểm tra điều kiện hợp lệ trước, còn Guard Clauses kiểm tra điều kiện không hợp lệ trước. Do đó, em cần sử dụng phép phủ định để chuyển đổi logic.

**Câu 7: De Morgan's Laws có vai trò gì trong bài này?**

Trả lời: Định luật De Morgan giúp biến đổi các biểu thức logic phủ định, ví dụ `!(A && B)` thành `!A || !B`. Nó hỗ trợ viết và đơn giản hóa các điều kiện logic. Tuy nhiên, bài này không bắt buộc phải sử dụng De Morgan vì chỉ cần phủ định từng điều kiện riêng lẻ.

### 3. Behavior Preservation – Bảo toàn hành vi

**Câu 8: Tại sao em phải giữ nguyên thứ tự kiểm tra điều kiện?**

Trả lời: Vì khi khách hàng vi phạm nhiều điều kiện cùng lúc, điều kiện được kiểm tra đầu tiên sẽ quyết định thông báo trả về. Nếu thay đổi thứ tự, kết quả có thể khác code gốc.

**Câu 9: Nếu khách hàng vừa bị khóa tài khoản vừa có nợ xấu thì kết quả là gì?**

Trả lời: Hệ thống trả về thông báo tài khoản đang bị khóa vì đây là điều kiện được kiểm tra đầu tiên trong

# 4. Flowchart

flowchart TD
    A([Start]) --> B{Có nợ xấu?}
    B -->|Có| C[Trả về: Từ chối do nợ xấu]
    B -->|Không| D{Credit Score <= 600?}
    D -->|Có| E[Trả về: Điểm tín dụng thấp]
    D -->|Không| F{Income < 10 triệu?}
    F -->|Có| G[Trả về: Thu nhập không đủ]
    F -->|Không| H{Age < 18?}
    H -->|Có| I[Trả về: Chưa đủ tuổi]
    H -->|Không| J{Tài khoản inactive?}
    J -->|Có| K[Trả về: Tài khoản chưa kích hoạt]
    J -->|Không| L[Trả về: Đủ điều kiện vay]
    C --> M([End])
    E --> M
    G --> M
    I --> M
    K --> M
    L --> M

# 5. Pseudo-code
FUNCTION verifyLoanEligibility(user)

    IF user has bad debt
        RETURN "Từ chối: Có nợ xấu"

    IF credit score <= 600
        RETURN "Từ chối: Điểm tín dụng thấp"

    IF income < 10,000,000
        RETURN "Từ chối: Thu nhập không đủ"

    IF age < 18
        RETURN "Từ chối: Chưa đủ tuổi"

    IF account is inactive
        RETURN "Từ chối: Tài khoản chưa kích hoạt"

    RETURN "Thành công: Đủ điều kiện vay vốn"

END FUNCTION