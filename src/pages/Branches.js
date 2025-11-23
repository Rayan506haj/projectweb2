import React from 'react';
import '../styles/Branches.css';
import { BranchList } from '../data/BranchList';
import BranchItem from '../components/BranchItem';

const Branches = () => {
    return ( 
        <div className="branch">
           {BranchList.map((branch, key) => {
          return (
            <BranchItem
              key={key}
              image={branch.image}
              name={branch.name}
              location={branch.location}
              
            />
          );
        })}
        
        </div>
    );
}
 
export default Branches;