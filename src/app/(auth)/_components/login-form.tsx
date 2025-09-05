/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  CloseCircleOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { Form, Input, Button, theme } from "antd";
import useLoginUser from "@/hooks/use-login-user";

const { useToken } = theme;

export default function LoginForm() {
  const { mutate, isPending } = useLoginUser();
  const { token } = useToken();

  const onFinish = (values: any) => {
    mutate(values);
  };

  return (
    <Form layout="vertical" onFinish={onFinish} autoComplete="off">
      {/* Email */}
      <Form.Item
        name="email"
        label={<span className="text-white">ایمیل</span>}
        rules={[
          { required: true, type: "email", message: "ایمیل معتبر وارد کنید" },
        ]}
      >
        <Input
          autoComplete="off"
          style={{
            backgroundColor: token.colorPrimary,
            color: "#fff",
            border: "1px solid white",
          }}
          allowClear={{
            clearIcon: <CloseCircleOutlined style={{ color: "#fff" }} />,
          }}
        />
      </Form.Item>

      {/* Password */}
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

      {/* Submit Button */}
      <Form.Item>
        <Button type="default" htmlType="submit" loading={isPending} block>
          {isPending ? "در حال ورود..." : "ورود"}
        </Button>
      </Form.Item>
    </Form>
  );
}
