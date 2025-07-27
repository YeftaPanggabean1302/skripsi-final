import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import TableRoleList from "@/Components/TJSL/Components/Table/User/TableRoleList";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import React, { useState } from "react";

const Create = () => {
    const { props } = usePage();
    const { permissionList } = props as any;

    const [roleName, setRoleName] = useState("");
    const [permissions, setPermissions] = useState<string[]>([]);
    const [errors, setErrors] = useState<any>({});

    const handlePermissionChange = (perm: string) => {
        setPermissions((prev) =>
            prev.includes(perm)
                ? prev.filter((p) => p !== perm)
                : [...prev, perm],
        );
    };

    // Set field error for SubmitButton
    const setFieldError = (field: string, message: string) => {
        setErrors((prev: any) => ({
            ...prev,
            [field]: message,
        }));
    };

    return (
        <MainTJSL
            header="Roles"
            title="Daftar Roles"
            secondTitle={["Tambah Roles"]}
            titleLinks={[RouteTJSL.Roles]}
        >
            <CardForm formTitle="Tambah Roles">
                <div className="row">
                    <div className="col-5">
                        <InputForm
                            placeholder="Masukkan nama roles"
                            type="text"
                            label="Roles"
                            name="roles" // changed from "roles" to "name"
                            value={roleName}
                            onChange={(val) =>
                                setRoleName(
                                    typeof val === "string" ? val : String(val),
                                )
                            }
                            required={true}
                            errorMessage={errors?.roles}
                        />
                    </div>
                </div>

                <div className="row mt-4">
                    <div className="col-12">
                        <TableRoleList
                            permissionList={permissionList}
                            selectedPermissions={permissions}
                            onPermissionChange={handlePermissionChange}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <SubmitButton
                                data={{
                                    form: { roles: roleName },
                                    permissions,
                                }}
                                addClass="ml-2"
                                redirectUrl={RouteTJSL.Roles}
                                requiredFields={["roles"]}
                                url={EndPointRouteTJSL.RoleMasterStore}
                                setFieldError={setFieldError}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Create;
