import React, { useState } from "react";
import { Row, Descriptions, Checkbox, Col, Typography } from "antd";
import { Main } from "../../Layouts/Main";
import { Route } from "../../Enums/Route";
import { TDataRole } from "../../Modules/Role";
import { TDataPermissionGroup } from "../../Modules/Permission";
import {
    camelToSanake,
    deleteArrayByValues,
    getInstersec,
} from "../../Utils/utils";

type TPropsRole = {
    data: TDataRole;
    id: string;
    permissionGroup: TDataPermissionGroup;
    isUpdate: boolean;
};

const DetailPage = (props: TPropsRole): JSX.Element => {
    const { id, data, permissionGroup } = props;
    const [permissionKeys, setPermissionKeys] = useState(
        data?.permissions.map((permission) => permission.key) || []
    );

    return (
        <Main
            title="Role Permissions"
            breadcrumbs={[
                { label: "Role Permissions", href: `${Route.Role}` },
                { label: "Detail", href: `${Route.Role}/${id}` },
            ]}
        >
            <Row className="detail-card">
                <Descriptions
                    title=""
                    column={{ xs: 1, sm: 1, md: 1 }}
                    colon={false}
                    labelStyle={{ color: "#919EAB", width: 150 }}
                >
                    <Descriptions.Item label="Name" span={12}>
                        {data.name}
                    </Descriptions.Item>
                </Descriptions>

                <Row>
                    {Object.keys(permissionGroup).map((key, index) => {
                        const titleClass = index !== 0 && "checkbox-title";
                        return (
                            <Col span={24}>
                                <Typography.Paragraph className={titleClass}>
                                    {camelToSanake(key)
                                        .replace("_", " ")
                                        .toUpperCase()}
                                </Typography.Paragraph>
                                <Checkbox.Group
                                    className="checkbox-group"
                                    disabled={true}
                                    defaultValue={getInstersec(
                                        permissionGroup[key],
                                        permissionKeys
                                    )}
                                    onChange={(values: string[]) => {
                                        const initialValue = getInstersec(
                                            permissionGroup[key],
                                            permissionKeys
                                        );
                                        const permissionProcess =
                                            deleteArrayByValues(
                                                permissionKeys,
                                                initialValue
                                            );
                                        const mergeWithChoosen = [];
                                        mergeWithChoosen.push(
                                            ...permissionProcess,
                                            ...values
                                        );
                                        setPermissionKeys(mergeWithChoosen);
                                    }}
                                >
                                    <Row>
                                        {permissionGroup[key].map(
                                            (permissionSet) => (
                                                <Col
                                                    xs={{ span: 24 }}
                                                    md={{ span: 12 }}
                                                    lg={{ span: 8 }}
                                                >
                                                    <Checkbox
                                                        value={permissionSet}
                                                    >
                                                        {permissionSet}
                                                    </Checkbox>
                                                </Col>
                                            )
                                        )}
                                    </Row>
                                </Checkbox.Group>
                            </Col>
                        );
                    })}
                </Row>
            </Row>
        </Main>
    );
};

export default DetailPage;
