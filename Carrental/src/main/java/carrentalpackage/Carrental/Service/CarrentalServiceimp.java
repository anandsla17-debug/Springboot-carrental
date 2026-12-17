package carrentalpackage.Carrental.Service;

import carrentalpackage.Carrental.DTO.CarrentalDto;
import carrentalpackage.Carrental.Entity.CarrentalEntity;
import carrentalpackage.Carrental.Respository.CarrentalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CarrentalServiceimp implements  CarrentalService{
    @Autowired
    private CarrentalRepository carrentalRepository;

    @Override
    public CarrentalEntity AddDatalogic(CarrentalDto carrentalDto){
        //logic 1
//        CarrentalEntity savethedate= new CarrentalEntity(carrentalDto.getCarname()
//                ,carrentalDto.getCarrentalprime(),
//                carrentalDto.getDistance(),
//                carrentalDto.getLocation(),
//                carrentalDto.getSeatsize(),
//                carrentalDto.getConsumername(),
//                carrentalDto.getPhoneno(),
//                carrentalDto.getAcornonac(),
//                carrentalDto.getPerssonalid());
        //logic 2
        CarrentalEntity savethedate= new CarrentalEntity();
        savethedate.setCarname(carrentalDto.getCarname());
        savethedate.setCarrentalprime(carrentalDto.getCarrentalprime());
        savethedate.setDistance(carrentalDto.getDistance());
        savethedate.setLocation(carrentalDto.getLocation());
        savethedate.setSeatsize(carrentalDto.getSeatsize());
        savethedate.setConsumername(carrentalDto.getConsumername());
        savethedate.setPhoneno(carrentalDto.getPhoneno());
        savethedate.setAcornonac(carrentalDto.getAcornonac());
        savethedate.setPerssonalid(carrentalDto.getPerssonalid());
      return  carrentalRepository.save(savethedate);




    }

}
