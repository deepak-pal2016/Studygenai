/* eslint-disable @typescript-eslint/no-unused-vars */
import { StyleSheet } from "react-native";
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from "../../../constant/dimenstions";
import {  Colors, Typography } from "../../../constant/index";

const styles =  StyleSheet.create({
    container: {
        borderWidth: 1,
        borderRadius: hp(1),
        borderColor: Colors.ERROR[100],
        backgroundColor: Colors.COMMON[100],
        width: wp(80),
        alignSelf: 'center',
        flexDirection: 'column',
        marginTop: hp(1),
        shadowColor: Colors.COMMON[100],
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 10,
        shadowRadius: 20,
        elevation: 3,
    },
    input: {
       bottom:hp(.2),
        color: Colors.TEXT[300],
        ...Typography.Body24Regular13,
        paddingHorizontal: hp(5.2),
        borderRadius: hp(1),
        textAlignVertical:'center',
        top:1
    },
    labelContainer: {
        position: 'absolute',
        paddingHorizontal: hp(5),
    },
    label: {
        color: Colors.SECONDARY[200],
        ...Typography.Caption12,
        bottom: 2.5
    },
    error: {
        marginTop: hp(.5),
        marginLeft: hp(.5),
        color: Colors.ERROR[100],
        maxWidth: wp(90),
        ...Typography.Body24Regular13,
    },
    secureBtn: {
        position: 'absolute',
        right: 15,
        top: hp(2),
    },
    eyeStyle: {
        height: wp(5),
        width: wp(6),
        tintColor: Colors.SECONDARY[400],
        resizeMode: 'contain',
    },
    lefticon: {
        width: hp(2),
        height: hp(.6),
        left: hp(1.4),
        top: hp(1.9),
    },
    floatlabelcontainer: {
        flexDirection: 'row',
        width: wp(45),
    },
    floatlable: {
        color:'black',
        ...Typography.BodyRegular12,
        left: hp(0),
        top:hp(.2)
    }
});

export default styles;
