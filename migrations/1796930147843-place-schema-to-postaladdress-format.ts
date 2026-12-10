import { MongoDBDriver } from "@database/Drivers/MongoDriver";
import config from "@src/config";
import { runQueriesOnDatabase } from "@database/Helper/MongodbRunQueries";

const setCurrentValuesToPostalAddress: any = [
    {
        $set: {
            postalAddress: {
                $ifNull: [
                    "$postalAddress",
                    {
                        address: "$address",
                        city: "$city",
                        region: "$region",
                        mrc: "$mrc",
                        province: "$province",
                        postalCode: "$postalCode",
                        country: "$country",
                    },
                ],
            },
        },
    },
];

const unsetCurrentValuesFromPlace: any = {
    $unset: {
        address: "",
        city: "",
        region: "",
        mrc: "",
        province: "",
        postalCode: "",
        country: "",
    },
};
const queryPlaceToPostalAddressFormat: any = [
    {
        collection: "places",
        queries: [setCurrentValuesToPostalAddress, unsetCurrentValuesFromPlace],
    },
];

/**
 * Up method, executed when we up migrations.
 */
export async function up(): Promise<void> {
    const driver: MongoDBDriver = new MongoDBDriver(config.migrations);
    await runQueriesOnDatabase(
        driver,
        "bdsol-data",
        queryPlaceToPostalAddressFormat,
        "Moving address data into PostalAddress object",
        "up"
    );
}

/**
 * Down method, executed when we roll back migration.
 */
export async function down(): Promise<void> {
    const driver: MongoDBDriver = new MongoDBDriver(config.migrations);

    const restoreCurrentValues: any = [
        {
            $set: {
                address: "$postalAddress.address",
                city: "$postalAddress.city",
                region: "$postalAddress.region",
                mrc: "$postalAddress.mrc",
                province: "$postalAddress.province",
                postalCode: "$postalAddress.postalCode",
                country: "$postalAddress.country",
            },
        },
        {
            $unset: "postalAddress",
        },
    ];

    const queryPostalAddressToCurrentValues: any = [
        {
            collection: "places",
            queries: [restoreCurrentValues],
        },
    ];

    await runQueriesOnDatabase(
        driver,
        "bdsol-data",
        queryPostalAddressToCurrentValues,
        "Moving postalAddress data back to root properties",
        "down"
    );
}
