function delayTask(name) {
  return new Promise(resolve => {
    const time = Math.random() * 1500 + 500;

    setTimeout(() => {
      console.log(name + " completed");
      resolve();
    }, time);
  });
}

async function runTasks() {
  await delayTask("Task A");
  await delayTask("Task B");
  await delayTask("Task C");

  console.log("All tasks completed");
}

runTasks();