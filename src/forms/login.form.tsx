"use client";

import { signInWithCredentials } from "@/actions/sign-in";
import { Button, Form, Input } from "@heroui/react";
import { useState } from "react";
import { useI18n } from "@/providers/i18n-provider";

interface IProps {
  onClose: () => void;
}

const LoginForm = ({ onClose }: IProps) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: ""
  });
  const { forms } = useI18n();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await signInWithCredentials(formData.email, formData.password);

    window.location.reload();

    onClose();
  };

  return (
    <Form className="w-full" onSubmit={handleSubmit}>
      <Input
        aria-label="Email"
        isRequired
        name="email"
        placeholder={forms?.loginEmailPlaceholder ?? "Введите email"}
        type="email"
        value={formData.email}
        classNames={{
          inputWrapper: "bg-default-100",
          input: "text-sm focus:outline-none "
        }}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        validate={(value) => {
          if (!value) return forms?.loginEmailRequired ?? "Почта обязательна";
          return null;
        }}
      />
      <Input
        isRequired
        name="password"
        placeholder={forms?.loginPasswordPlaceholder ?? "Введите пароль"}
        type="password"
        value={formData.password}
        classNames={{
          inputWrapper: "bg-default-100",
          input: "text-sm focus:outline-none "
        }}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        validate={(value) => {
          if (!value) return forms?.loginPasswordRequired ?? "Пароль обязателен";
          return null;
        }}
      />

      <div className="flex w-[100%]  gap-4 items-center pt-8 justify-end">
        <Button variant="light" onPress={onClose}>
          {forms?.loginCancel ?? "Отмена"}
        </Button>
        <Button color="primary" type="submit">
          {forms?.loginSubmit ?? "Войти"}
        </Button>
      </div>
    </Form>
  );
};

export default LoginForm;
