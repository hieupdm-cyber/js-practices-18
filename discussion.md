# 1. Guard Clauses giúp ích gì cho bộ nhớ hoặc tốc độ xử lý?

Guard Clauses giúp hàm kết thúc sớm khi phát hiện điều kiện không hợp lệ (return ngay), tránh kiểm tra những điều kiện không cần thiết. Điều này có thể giảm số lần xử lý và giúp code dễ đọc hơn. Tuy nhiên, mức tiết kiệm bộ nhớ thường không đáng kể.

# 2. Tại sao không cần dùng từ khóa else nữa?

Vì return kết thúc hàm ngay lập tức. Khi một điều kiện được thỏa mãn, chương trình đã thoát khỏi hàm nên không cần else để ngăn các đoạn code phía sau chạy tiếp.

# 3. Định luật De Morgan đóng vai trò gì trong việc làm phẳng code?

   De Morgan giúp biến đổi điều kiện phủ định của biểu thức logic, giúp viết các điều kiện kiểm tra rõ ràng hơn.

Hai quy tắc:
- !(A && B) tương đương !A || !B.
- !(A || B) tương đương !A && !B.
   Trong Guard Clauses, em có thể dùng các điều kiện phủ định để kiểm tra trường hợp không hợp lệ trước, sau đó xử lý trường hợp hợp lệ ở cuối hàm.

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