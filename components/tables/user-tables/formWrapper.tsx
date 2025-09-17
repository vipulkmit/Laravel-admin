"use client";
import { ProductForm } from "@/components/forms/product-form";
import { AppState, UserData, useUserStore } from "@/lib/store";
import React from "react";

interface FormWrapperProps {
  userId: string;
}

const FormWrapper: React.FC<FormWrapperProps> = ({ userId }) => {
  const { users } = useUserStore((state: AppState) => ({
    users: state.users,
  }));

  const findUser = users.find((item: UserData) => item.id === userId);

  return (
    <>
      {findUser ? (
        <ProductForm
          categories={[
            { _id: "Super Admin", name: "Super Admin" },
            { _id: "Admin", name: "Admin" },
            { _id: "User", name: "User" },
          ]}
          initialData={findUser}
          key={null}
        />
      ) : (
        <ProductForm
          categories={[
            { _id: "Super Admin", name: "Super Admin" },
            { _id: "Admin", name: "Admin" },
            { _id: "User", name: "User" },
          ]}
          initialData={null}
          key={null}
        />
      )}
    </>
  );
};

export default FormWrapper;
