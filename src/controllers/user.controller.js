import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { User } from '../models/user.model.js';

export let bulkCreate = asyncHandler(async (req, res) => {

    let users = req.body;

    if(!users){
        throw new ApiError(400, 'please provide users details in bulk');
    }

    let { email, fullName, phone, walletBalance , isBlocked , kycStatus } = users;

    let userModel = [];

    for(let i in email){

        let user = new User();

        user.email = email[i];
        user.fullName = fullName[i];
        user.phone = phone[i];
        user.walletBalance = walletBalance ? walletBalance[i] : 0;
        user.isBlocked = isBlocked ? isBlocked[i] : false;
        user.kycStatus = kycStatus ? kycStatus[i] : 'pending';

        userModel.push(user);
    }

    const result = await User.insertMany(userModel);

    return res.status(201).json(new ApiResponse(201, 'users have been inserted', result));
});

export let updateOne = asyncHandler(async (req, res) => {

    let id = req.params.id;

    let { email, phone, fullName, walletBalance, isBlocked, kycStatus } = req.body || {};

    let user = await User.findById({ _id: id });

    if(!user) throw new ApiError(404, 'user could not be found');

    user.email = email || user.email;
    user.phone = phone || user.phone;
    user.fullName = fullName || user.fullName;
    user.walletBalance = walletBalance || user.walletBalance;
    user.isBlocked = isBlocked || isBlocked;
    user.kycStatus = kycStatus || user.kycStatus;

    await User.updateOne({ _id: id }, { $set: user });

    return res.status(201).json(new ApiResponse(201, 'profile has been updated', user));
    
});