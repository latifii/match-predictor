/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import useRegisterUser from "@/hooks/use-register-user";
import {
  CloseCircleOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { Form, Input, Button, theme } from "antd";

// import useRegisterUser from "@/hooks/useRegisterUser";
const { useToken } = theme;
export default function RegisterForm() {
  const { mutate, isPending } = useRegisterUser();

  const onFinish = (values: any) => {
    mutate(values);
  };
  const { token } = useToken();
  return (
    <Form layout="vertical" onFinish={onFinish} autoComplete="off">
      <Form.Item
        name="name"
        label={<span className="text-white">نام و نام خانوادگی</span>}
        className="text-white"
        rules={[{ required: true, message: "نام و نام خانوداگی را وارد کنید" }]}
      >
        <Input
          style={{
            backgroundColor: token.colorPrimary,
            color: "#fff",
            border: "1px solid white",
          }}
          allowClear={{
            clearIcon: <CloseCircleOutlined style={{ color: "#fff" }} />,
          }}
          autoComplete="off"
        />
      </Form.Item>
      <Form.Item
        name="email"
        label={<span className="text-white">ایمیل</span>}
        rules={[
          { required: true, type: "email", message: "ایمیل معتبر وارد کنید" },
        ]}
      >
        <Input
          style={{
            backgroundColor: token.colorPrimary,
            color: "#fff",
            border: "1px solid white",
          }}
          allowClear={{
            clearIcon: <CloseCircleOutlined style={{ color: "#fff" }} />,
          }}
          autoComplete="off"
        />
      </Form.Item>
      <Form.Item
        name="password"
        label={<span className="text-white">رمز عبور</span>}
        rules={[{ required: true, message: "رمز عبور را وارد کنید" }]}
      >
        <Input.Password
          autoComplete="off"
          style={{
            backgroundColor: token.colorPrimary,
            color: "#fff",
            border: "1px solid white",
          }}
          iconRender={(visible) =>
            visible ? (
              <EyeOutlined style={{ color: "#fff" }} />
            ) : (
              <EyeInvisibleOutlined style={{ color: "#fff" }} />
            )
          }
        />
      </Form.Item>
      <Form.Item>
        <Button type="default" htmlType="submit" loading={isPending} block>
          {isPending ? "در حال ارسال..." : "ثبت‌نام"}
        </Button>
      </Form.Item>
    </Form>
  );
}
