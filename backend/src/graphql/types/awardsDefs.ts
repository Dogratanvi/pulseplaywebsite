import sendGridEmail from "../../util/sendGridEmail.js";
import { TeamMember } from "../../models/teamMember.js";
import moment from "moment";


import { gql } from "graphql-tag";
import cron from "node-cron";
// const { Parking } = require('../models/Parking');
export default gql`
   scalar Date
  type Awards {
  title:String
   location:String
    decription:String
     date:String
      status:Boolean
       img:[String]
        id:ID
        createdAt:Date
        updatedAt:Date
        updatedBy:updatedBy

  }

  type memberUpdate {
        memberName:String
  }
  type updatedBy {
    member: memberUpdate
  }

  type Query {
    getAllAwards: [ Awards]
   
  getAwardsById(id: ID):  Awards
  getAllActiveAwards:[Awards]
  }

  type Mutation {

    editAwards(title:String, location:String, decription:String, date:String, status:Boolean, img:String, id:ID):  Awards
   addAwards(title: String, ):  Awards
  }
`;
