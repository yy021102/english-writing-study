const url=`${process.env.GITHUB_API_URL}/repos/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}/artifacts`;
for(let attempt=0;attempt<12;attempt++){
  const response=await fetch(url,{headers:{Authorization:`Bearer ${process.env.GITHUB_TOKEN}`,Accept:'application/vnd.github+json'}});
  if(!response.ok)throw Error(`Artifact lookup failed (${response.status})`);
  const result=await response.json();
  if(result.artifacts?.some(a=>a.name==='github-pages'&&!a.expired)){console.log('Pages artifact is available.');process.exit(0)}
  console.log(`Waiting for artifact metadata (${attempt+1}/12).`);
  await new Promise(resolve=>setTimeout(resolve,5000));
}
throw Error('Pages artifact metadata did not become available.');
