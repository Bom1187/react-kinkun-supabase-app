import React from "react";
import food from "../assets/food.png";
import Footer from "../components/Footer";

export default function AddKinkun() {
  return (
    <div className="w-10/12 mx-auto border-gray-300 p-4 shadow-md">
      <h1 className="text-2xl font-bold text-center text-blue-700">
        Kinkun App (Supabase)
      </h1>
      <h1 className="text-2xl font-bold text-center text-blue-700">
        บันทึกการกิน
      </h1>
      <img src={food} alt="อาหาร" className="block mx-auto w-30 mt-5" />
    </div>
  );
}
