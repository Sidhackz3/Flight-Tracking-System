// client/src/pages/FlightCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { FaPlaneArrival, FaPlaneDeparture } from 'react-icons/fa';

export default function FlightCard({ flight }) {
  const dep = flight.departure || {};
  const arr = flight.arrival || {};
  const airline = flight.airline || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-blue-500/10 to-blue-700/10 backdrop-blur-md p-5 rounded-2xl shadow-xl hover:shadow-2xl transition-transform transform hover:scale-105"
    >
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-blue-700">
            {flight.flight?.iata || flight.flight_iata || 'Unknown Flight'}
          </h2>
          <p className="text-gray-700 text-sm">{airline.name || 'Unknown Airline'}</p>
        </div>
        <div className="text-sm text-slate-500">{dep.scheduled_time?.slice(11, 16)}</div>
      </div>

      <div className="flex justify-between items-center mt-4">
        <div className="flex items-center space-x-2">
          <FaPlaneDeparture className="text-blue-600" />
          <span className="text-sm font-semibold">{dep.iata || flight.dep_iata}</span>
        </div>
        <div className="w-24 border-t-2 border-dashed border-gray-400"></div>
        <div className="flex items-center space-x-2">
          <FaPlaneArrival className="text-green-600" />
          <span className="text-sm font-semibold">{arr.iata || flight.arr_iata}</span>
        </div>
      </div>
    </motion.div>
  );
}
