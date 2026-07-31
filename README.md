# soilsens-ui
This project contains UI code for soilsens.com

### Getting Started
To get started with the project, follow these simple steps:

### Clone the repository:

```git clone git@github.com:proximal-soilsens/soilsens-ui.git```

### Install dependencies:

```
    cd soilsens-ui
    npm install
```

### Development Server
Run ng serve for a dev server. Navigate to http://localhost:4200/. The app will automatically reload if you change any of the source files.


``` ng serve ```

### Code Scaffolding
Run ```ng generate component component-name``` to generate a new component. You can also use ng generate directive|pipe|service|class|guard|interface|enum|module.

### Build

Run the following to create a production build. The build artifacts will be stored in the `dist/` directory.

```
ng build --configuration production
```

### Package the Build

After building, create a `dist.zip` archive for deployment:

```
cd dist && zip -r ../dist.zip . && cd ..
```

This produces a `dist.zip` file in the project root.

### Deploy to Server

#### 1. Copy the archive to the server

```
scp -i <path-to-your-key> -r ./dist.zip ec2-user@13.235.4.164:/home/ec2-user
```

Replace `<path-to-your-key>` with the path to your SSH private key (e.g. `~/.ssh/my-key.pem`).

#### 2. SSH into the server

```
ssh -i <path-to-your-key> ec2-user@13.235.4.164
```

#### 3. Unzip and deploy

```
cd /home/ec2-user
unzip -o dist.zip -d dist
sudo cp -r dist/soilsens-ui/* /usr/share/nginx/html/
sudo systemctl restart nginx
```

### Further Help
To get more help on the Angular CLI use ng help or check out the Angular CLI Overview and Command Reference.