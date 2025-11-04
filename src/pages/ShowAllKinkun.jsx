import React, { useState, useEffect } from "react";
import food from "../assets/food.png";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { supabase } from "../lib/supabaseClients";

export default function ShowAllKinkun() {
  const [kinkuns, setKinkuns] = useState([]);

  useEffect(() => {
    // ฟังก์ชันดึงข้อมูลจาก Supabase
    const fetchKinkuns = async () => {
      const { data, error } = await supabase
        .from("kinkun_tb")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        alert("เกิดข้อผิดพลาดในการดึงข้อมูลการกิน กรุณาลองใหม่อีกครั้ง");
        console.error("Fetch error:", error);
      } else {
        setKinkuns(data);
      }
    };

    fetchKinkuns();
  }, []);

  return (
    <>
      <div className="w-10/12 mx-auto border-gray-300 p-4 shadow-md">
        <h1 className="text-2xl font-bold text-center text-blue-700">
          Kinkun App (Supabase)
        </h1>

        <h1 className="text-2xl font-bold text-center text-blue-700">
          บันทึกการกิน
        </h1>

        <img src={food} alt="อาหาร" className="block mx-auto w-25 mt-5" />

        {/* ปุ่มเพิ่มข้อมูล */}
        <div className="my-8 flex justify-end">
          <Link
            to="/addkinkun"
            className="bg-blue-700 p-3 rounded hover:bg-blue-800 text-white"
          >
            เพิ่มการกิน
          </Link>
        </div>

        {/* ตารางแสดงข้อมูล */}
        <table className="w-full border border-gray-700 text-sm">
          <thead>
            <tr className="bg-gray-300">
              <th className="border border-gray-700 p-2">รูป</th>
              <th className="border border-gray-700 p-2">กินอะไร</th>
              <th className="border border-gray-700 p-2">กินที่ไหน</th>
              <th className="border border-gray-700 p-2">กินไปเท่าไหร่</th>
              <th className="border border-gray-700 p-2">วันไหน</th>
              <th className="border border-gray-700 p-2">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {kinkuns.map((kinkun) => (
              <tr key={kinkun.id}>
                <td className="border border-gray-700 p-2 text-center">
                  {kinkun.food_image_url ? (
                    <img
                      src={kinkun.food_image_url}
                      alt="รูปอาหาร"
                      className="w-20 mx-auto"
                    />
                  ) : (
                    "-"
                  )}
                </td>
                <td className="border border-gray-700 p-2">{kinkun.food_name}</td>
                <td className="border border-gray-700 p-2">{kinkun.food_where}</td>
                <td className="border border-gray-700 p-2">{kinkun.food_pay}</td>
                <td className="border border-gray-700 p-2">
                  {new Date(kinkun.created_at).toLocaleDateString("th-TH")}
                </td>
                <td className="border border-gray-700 p-2">แก้ไข | ลบ</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Footer />
    </>
  );
}
