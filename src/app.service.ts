import { Injectable } from '@nestjs/common';
import { Worker } from 'worker_threads';
import { workerFilePath } from './worker/config';
import { error } from 'console';

@Injectable()
export class AppService {
  blocking(cpuTime: number) {
    const startTime = Date.now();

    while (Date.now() - startTime < cpuTime) {}
    console.log('hello world');
    return 'hello world';
  }

  async worker(cpuTime: number){
    return new Promise((resolve,reject) => {
      const worker = new Worker(workerFilePath,{
        workerData:{
          cpuTime
        }
      })
      worker.on('message', (message) => {
        console.log('Main thread got the  darta',message);
        resolve(message);
      });
      worker.on('error',(err) =>{
        console.log('Wroker has a errro',err);
        reject(err)
      });
      worker.on('exit', (code) =>{
        console.log('Worker dis exit',code);
      })


    })
  }
}
