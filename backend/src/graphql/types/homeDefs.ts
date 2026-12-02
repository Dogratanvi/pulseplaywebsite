// const { default: gql } = require('graphql-tag');

import { TeamMember } from "../../models/teamMember.js";
import moment from "moment";

import { Notification } from "../../models/notification.js";
import { gql } from "graphql-tag";
import cron from "node-cron";



// const { Parking } = require('../models/Parking');
export default gql`
  scalar Upload
  type Image {
    imgUrl: String
    imgAlt: String
  }
  type home {
    id: ID
    work: Client
    sort: Int
    image: String
    color: String
  }
  type kpi {
    id: ID
    title: String
    description: String
    sort: Int
    color: String
  }

  type Query {
    getHomeWork: [home]
    getAllKpi: [kpi]
    getWorkClients(id: ID): [teamMember]
  }

  type Mutation {
    addHomePageWork(image: String, work: String): home
    editHomePageWork(image: String, work: String, id: ID, color: String): home
    sortHomePage(sort: String): [home]
    sortKpi(sort: String): [kpi]
    editKpi(title: String, description: String, id: ID, color: String): kpi
    addKpi(title: String, description: String): kpi
  }
`;
