import { Button } from '@heroui/react';
import React from 'react';
import Marquee from 'react-fast-marquee';

const BreakingNews = () => {
    return (
      <div className="flex gap-2 bg-slate-200 p-3">
        <Button variant="danger" className="rounded-md">
          Breaking News
        </Button>
        <Marquee pauseOnHover={true}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi amet
          ullam repellendus magnam quam repudiandae sunt aspernatur numquam
          harum aut. Vel beatae ex culpa fuga, sit voluptates placeat facilis
          obcaecati?
        </Marquee>
      </div>
    );
};

export default BreakingNews;