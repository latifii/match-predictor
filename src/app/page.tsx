"use client";

import { useUser } from "@/context/user-context";
import { Flex, Typography } from "antd";
const { Title } = Typography;
export default function Home() {
  const { user } = useUser();

  return (
    <Flex gap={4} vertical>
      <h1 className="text-white font-bold text-base mb-4">
        {" "}
        جناب {user?.name} خوش آمدی
      </h1>
      <p>به زودی پیش بینی مسابقات گذاشته میشود</p>
    </Flex>
  );
}
