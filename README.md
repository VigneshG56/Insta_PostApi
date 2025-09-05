Step 1: Create a facebook(facebook.com) account using mailid and set password  
Step 2: Creating a developer account in facebook                                                                          (https://developers.facebook.com/),
              using your facebook account mail id wait until they aprove you so that you                   can able to get access.
Step 3: Create instagram account login using facebook then switch that account                    into proffestional account ( settings>account type and tools>switch to                         professtional )  
Step 4: go to meta (https://business.facebook.com/) it will ask us to create a                            business name (eg.Jasper's Market )and mail id with password and create a           account in it
Step 5: After getting approval login into meta vi facebook login then you will see the       business name here jasper's Market business portfolio so under that Create a page give a name and submit it it will create page and give full access

Step 6: Same as page add instagram account in it , there is an option called instagram account click on add and add your ig account  and mainly you have to give full acces to it by clikcing add people and give your coount name

Step 7: then same you have to add the app in it ... foe that if you already created the app means just copy the app id and under add existing app use that id and add it or else create a new one 

Step 8:  go to your facebook page (eg. JShoper) settings>linked account and connect Instagram there. 

Step 9: then come to business account page there you can find tools and inside add page and ig permissions and give user access token then generate token and then copy the token and extend it via token debuger 

Step 10: copy the token paste with end point 
(https://graph.facebook.com/v18.0/709986562201502?fields=instagram_business_account&access_token= Paste your token here  ) and chnage the 709986562201502 into your facebook page id , then if you give enter you will get instagram account id .. copy it and paste it in your code 

Step 11:  after that add nessary code for posting image as well vedio then run a file check in postman using post method 
 
How to run :  For posting Image 

Step 1 :  run a file from the root  ( new terminal > PS C:\Users\Vignesh G\InstagramAutoPoster> npx ts-node src/index.ts)  then run  it will run Server is running at http://localhost:3000 

Step 2 : Open post man create new one with post method add (http://localhost:3000/post-image) 

Step 3 : open Authorization add barrier token and add the access token in it ensure no gap and extra space in token 

Step 4 : then select body then select raw (json) then  add 
         {
  "caption": "Test post from local",
  "imageUrl": "https://images.pexels.com/photos/33653821/pexels-photo-33653821.jpeg"
}  

Step 5 : then give send you will get a post successful mesg 
         {
    "message": "Image posted successfully",
    "result": {
        "id": "18025690469524857"
    }
}  

For posting vedio 

Step 1 will be same 

Step 2 : Open post man create new one with post method add (http://localhost:3000/post-video) 

Step 3 : simply go to body and add x-www-form-urllencoded then under that add caption with value and videoUrl with direct mp3 file for video then only it works then no need for anything just simply you can send a request so that we post a video  

Step 4 : then we got 

{
    "message": "Video posted successfully",
    "result": {
        "id": "18068284105960940"
    }
}
