import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const VerifyAccount = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("Đang kiểm tra...");
  const userId = searchParams.get("userId");
  const token = searchParams.get("token");
  useEffect(() => {
    const verifyToken = async () => {
      if (!userId || !token) {
        setStatus("Thiếu thông tin xác thực.");
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:3000/api/v1/auth/verify?userId=${userId}&token=${token}`,
          {
            method: "GET",
          }
        );
        const data = await response.json();
        setStatus(data.message);
      } catch (error) {
        setStatus("Xác thực thất bại: " + error.message);
      }
    };

    verifyToken();
  }, [userId, token]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          color: "#2151bc",
        }}
      >
        Bạn Đã Xác Thực Tài Khoản Thành Công
      </h1>
      <p>{status}</p>
    </div>
  );
};

export default VerifyAccount;
